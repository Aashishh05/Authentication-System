import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type Request = AuthRequest;
import {
  getSessions,
  revokeSession,
  revokeAllOtherSessions,
} from "../services/session.service";
import { HTTP_STATUS } from "../constants";
import { AppError } from "../errors";

const handleError = (error: unknown, res: Response, _next: NextFunction) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errors: error.errors,
    });
  }
  console.error("Session Controller error:", error);
  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    message: "An error occurred",
  });
};

export const getSessionsController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const sessions = await getSessions(req.user!.id);
    // Mark current session (we could add logic to detect current based on device)
    const currentSessionId = (req as any).deviceId;
    const sessionsWithCurrent = sessions.map((s) => ({
      ...s,
      current: s.id === currentSessionId,
    }));
    return res.status(HTTP_STATUS.OK).json({ sessions: sessionsWithCurrent });
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const revokeSessionController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sessionId } = req.params;
    const result = await revokeSession(req.user!.id, sessionId as string);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const revokeAllOtherSessionsController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const currentDeviceId = (req as any).deviceId;
    if (!currentDeviceId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ message: "Current device not identified" });
    }
    const result = await revokeAllOtherSessions(req.user!.id, currentDeviceId);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};