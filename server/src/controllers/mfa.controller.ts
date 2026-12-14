import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  getMFAStatus,
  setupMFA,
  verifyMFA,
  disableMFA,
  regenerateBackupCodes,
  verifyMFAChallenge,
} from "../services/mfa.service";
import { HTTP_STATUS } from "../constants";
import { AppError } from "../errors";

const handleError = (error: unknown, res: Response, _next: NextFunction) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errors: error.errors,
    });
  }
  console.error("MFA Controller error:", error);
  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    message: "An error occurred",
  });
};

export const getMFAStatusController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getMFAStatus(req.user!.id);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const setupMFAController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await setupMFA(req.user!.id);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const verifyMFAController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { code } = req.body;
    const result = await verifyMFA(req.user!.id, code);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const disableMFAController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { password, code } = req.body;
    const result = await disableMFA(req.user!.id, password, code);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const regenerateBackupCodesController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { password, code } = req.body;
    const result = await regenerateBackupCodes(req.user!.id, password, code);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};

export const verifyMFAChallengeController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { challengeToken, code } = req.body;
    const result = await verifyMFAChallenge(challengeToken, code, res);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    return handleError(error, res, next);
  }
};