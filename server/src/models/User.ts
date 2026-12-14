import { Schema, model, Document } from "mongoose";

export type Role = "user" | "moderator" | "admin";

export interface TrustedDevice {
  deviceId: string;
  name: string;
  ip: string;
  userAgent: string;
  lastUsed: Date;
  createdAt: Date;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;          // missing for OAuth-only users
  role: Role;
  isVerified: boolean;
  googleId?: string;
  avatar?: string;
  refreshTokens: string[];    // hashes of active refresh tokens
  verifyToken?: string;       // hashed
  resetToken?: string;        // hashed
  resetTokenExpires?: Date;
  mfaEnabled: boolean;
  mfaSecret: string;          // encrypted base32 secret
  mfaBackupCodes: string[];   // hashed backup codes
  trustedDevices: TrustedDevice[];
}

const trustedDeviceSchema = new Schema<TrustedDevice>(
  {
    deviceId: { type: String, required: true },
    name: { type: String, required: true },
    ip: { type: String, required: true },
    userAgent: { type: String, required: true },
    lastUsed: { type: Date, required: true },
    createdAt: { type: Date, required: true, default: Date.now },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false },
    role: { type: String, enum: ["user", "moderator", "admin"], default: "user" },
    isVerified: { type: Boolean, default: false },
    googleId: String,
    avatar: String,
    refreshTokens: { type: [String], default: [], select: false },
    verifyToken: { type: String, select: false },
    resetToken: { type: String, select: false },
    resetTokenExpires: Date,
    mfaEnabled: { type: Boolean, default: false },
    mfaSecret: { type: String, select: false },
    mfaBackupCodes: { type: [String], default: [], select: false },
    trustedDevices: { type: [trustedDeviceSchema], default: [] },
  },
  { timestamps: true }
);

export default model<IUser>("User", userSchema);