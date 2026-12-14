import crypto from "crypto";
import User, { TrustedDevice } from "../models/User";
import { NotFoundError } from "../errors";

const generateDeviceId = (): string => crypto.randomBytes(16).toString("hex");

export const getSessions = async (userId: string): Promise<{
  id: string;
  deviceName: string;
  ip: string;
  userAgent: string;
  createdAt: string;
  lastUsed: string;
  current: boolean;
}[]> => {
  const user = await User.findById(userId).select("+refreshTokens +trustedDevices");
  if (!user) throw new NotFoundError("User not found");

  return user.trustedDevices.map((device) => ({
    id: device.deviceId,
    deviceName: device.name,
    ip: device.ip,
    userAgent: device.userAgent,
    createdAt: device.createdAt.toISOString(),
    lastUsed: device.lastUsed.toISOString(),
    current: false, // Will be set by controller
  }));
};

export const revokeSession = async (userId: string, sessionId: string): Promise<{ message: string }> => {
  const user = await User.findById(userId).select("+refreshTokens +trustedDevices");
  if (!user) throw new NotFoundError("User not found");

  const deviceIndex = user.trustedDevices.findIndex((d) => d.deviceId === sessionId);
  if (deviceIndex === -1) throw new NotFoundError("Session not found");

  user.trustedDevices.splice(deviceIndex, 1);
  await user.save();

  return { message: "Session revoked successfully" };
};

export const revokeAllOtherSessions = async (userId: string, currentDeviceId: string): Promise<{ message: string }> => {
  const user = await User.findById(userId).select("+refreshTokens +trustedDevices");
  if (!user) throw new NotFoundError("User not found");

  user.trustedDevices = user.trustedDevices.filter((d) => d.deviceId === currentDeviceId);
  await user.save();

  return { message: "All other sessions revoked successfully" };
};

export const addTrustedDevice = async (
  userId: string,
  deviceName: string,
  ip: string,
  userAgent: string
): Promise<TrustedDevice> => {
  const user = await User.findById(userId).select("+trustedDevices");
  if (!user) throw new NotFoundError("User not found");

  const device: TrustedDevice = {
    deviceId: generateDeviceId(),
    name: deviceName,
    ip,
    userAgent,
    lastUsed: new Date(),
    createdAt: new Date(),
  };

  user.trustedDevices.push(device);
  await user.save();

  return device;
};

export const updateDeviceLastUsed = async (userId: string, deviceId: string): Promise<void> => {
  const user = await User.findById(userId).select("+trustedDevices");
  if (!user) return;

  const device = user.trustedDevices.find((d) => d.deviceId === deviceId);
  if (device) {
    device.lastUsed = new Date();
    await user.save();
  }
};