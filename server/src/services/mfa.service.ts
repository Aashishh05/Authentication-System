import bcrypt from "bcryptjs";
import crypto from "crypto";
import speakeasy from "speakeasy";
import QRCode from "qrcode";
import User from "../models/User";
import { config } from "../config";
import { UnauthorizedError, BadRequestError, NotFoundError } from "../errors";

const generateBackupCodes = (count = 10): string[] =>
  Array.from({ length: count }, () => crypto.randomBytes(4).toString("hex"));

const hashBackupCodes = async (codes: string[]): Promise<string[]> =>
  Promise.all(codes.map((code) => bcrypt.hash(code, config.bcryptRounds)));

export const getMFAStatus = async (userId: string): Promise<{
  enabled: boolean;
  backupCodesRemaining: number;
}> => {
  const user = await User.findById(userId).select("+mfaEnabled +mfaBackupCodes");
  if (!user) throw new NotFoundError("User not found");
  return {
    enabled: user.mfaEnabled,
    backupCodesRemaining: user.mfaBackupCodes.length,
  };
};

export const setupMFA = async (userId: string): Promise<{
  secret: string;
  qrCode: string;
  backupCodes: string[];
}> => {
  const user = await User.findById(userId);
  if (!user) throw new NotFoundError("User not found");
  if (user.mfaEnabled) throw new BadRequestError("MFA is already enabled");

  // Generate TOTP secret
  const secret = speakeasy.generateSecret({
    name: `${config.appName} (${user.email})`,
    length: 20,
  });

  // Generate QR code
  const qrCode = await QRCode.toDataURL(secret.otpauth_url!);

  // Generate backup codes
  const backupCodes = generateBackupCodes();
  const hashedBackupCodes = await hashBackupCodes(backupCodes);

  // Store secret temporarily (not enabled yet)
  user.mfaSecret = secret.base32;
  user.mfaBackupCodes = hashedBackupCodes;
  await user.save();

  return {
    secret: secret.base32,
    qrCode,
    backupCodes,
  };
};

export const verifyMFA = async (
  userId: string,
  code: string
): Promise<{ message: string }> => {
  const user = await User.findById(userId).select("+mfaSecret +mfaEnabled +mfaBackupCodes");
  if (!user) throw new NotFoundError("User not found");
  if (user.mfaEnabled) throw new BadRequestError("MFA is already enabled");
  if (!user.mfaSecret) throw new BadRequestError("MFA setup not initiated");

  const verified = speakeasy.totp.verify({
    secret: user.mfaSecret,
    encoding: "base32",
    token: code,
    window: 1,
  });

  if (!verified) {
    throw new UnauthorizedError("Invalid MFA code");
  }

  user.mfaEnabled = true;
  await user.save();

  return { message: "MFA enabled successfully. Save your backup codes." };
};

export const disableMFA = async (
  userId: string,
  password: string,
  code?: string
): Promise<{ message: string }> => {
  const user = await User.findById(userId).select("+password +mfaEnabled +mfaSecret +mfaBackupCodes");
  if (!user) throw new NotFoundError("User not found");
  if (!user.mfaEnabled) throw new BadRequestError("MFA is not enabled");

  // Verify password
  if (!user.password || !(await bcrypt.compare(password, user.password))) {
    throw new UnauthorizedError("Invalid password");
  }

  // If code provided, verify it
  if (code) {
    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret!,
      encoding: "base32",
      token: code,
      window: 1,
    });
    if (!verified) {
      throw new UnauthorizedError("Invalid MFA code");
    }
  }

  user.mfaEnabled = false;
  user.mfaSecret = "";
  user.mfaBackupCodes = [];
  await user.save();

  return { message: "MFA disabled successfully" };
};

export const regenerateBackupCodes = async (
  userId: string,
  password: string,
  code?: string
): Promise<{ backupCodes: string[] }> => {
  const user = await User.findById(userId).select("+password +mfaEnabled +mfaSecret +mfaBackupCodes");
  if (!user) throw new NotFoundError("User not found");
  if (!user.mfaEnabled) throw new BadRequestError("MFA is not enabled");

  // Verify password
  if (!user.password || !(await bcrypt.compare(password, user.password))) {
    throw new UnauthorizedError("Invalid password");
  }

  // If code provided, verify it
  if (code) {
    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret!,
      encoding: "base32",
      token: code,
      window: 1,
    });
    if (!verified) {
      throw new UnauthorizedError("Invalid MFA code");
    }
  }

  const backupCodes = generateBackupCodes();
  const hashedBackupCodes = await hashBackupCodes(backupCodes);
  user.mfaBackupCodes = hashedBackupCodes;
  await user.save();

  return { backupCodes };
};

export const verifyMFAChallenge = async (
  challengeToken: string,
  code: string,
  res: import("express").Response
): Promise<{ accessToken: string; user: import("../types").UserPublic }> => {
  // Decode challenge token (contains userId and a challenge identifier)
  let decoded: { id: string; challenge: string };
  try {
    const jwt = await import("jsonwebtoken");
    decoded = jwt.default.verify(challengeToken, config.accessTokenSecret) as {
      id: string;
      challenge: string;
    };
  } catch {
    throw new UnauthorizedError("Invalid or expired challenge");
  }

  if (decoded.challenge !== "mfa") {
    throw new UnauthorizedError("Invalid challenge type");
  }

  const user = await User.findById(decoded.id).select("+mfaSecret +mfaEnabled +mfaBackupCodes +password");
  if (!user) throw new NotFoundError("User not found");
  if (!user.mfaEnabled) throw new BadRequestError("MFA is not enabled for this user");

  // Try TOTP verification first
  let verified = speakeasy.totp.verify({
    secret: user.mfaSecret!,
    encoding: "base32",
    token: code,
    window: 1,
  });

  // If TOTP fails, try backup codes
  if (!verified && user.mfaBackupCodes.length > 0) {
    for (let i = 0; i < user.mfaBackupCodes.length; i++) {
      if (await bcrypt.compare(code, user.mfaBackupCodes[i])) {
        verified = true;
        // Remove used backup code
        user.mfaBackupCodes.splice(i, 1);
        await user.save();
        break;
      }
    }
  }

  if (!verified) {
    throw new UnauthorizedError("Invalid MFA code or backup code");
  }

  // Issue tokens
  const { signAccessToken, signRefreshToken, setRefreshCookie, hashToken: hashTokenFn } = await import(
    "./token.service"
  );
  const payload = { id: user._id.toString(), role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await User.updateOne(
    { _id: user._id },
    { $push: { refreshTokens: hashTokenFn(refreshToken) } }
  );
  setRefreshCookie(res, refreshToken);

  return {
    accessToken,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      avatar: user.avatar,
    },
  };
};