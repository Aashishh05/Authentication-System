import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validate";
import * as ctrl from "../controllers/mfa.controller";
import { mfaVerifySchema, mfaDisableSchema, mfaRegenerateSchema, mfaChallengeSchema } from "../validators/mfa.validator";

const router = Router();

// All MFA routes require authentication
router.use(authenticate);

// MFA status
router.get("/status", ctrl.getMFAStatusController);

// MFA setup (returns secret, QR code, backup codes)
router.post("/setup", ctrl.setupMFAController);

// MFA verify (enable after setup)
router.post("/verify", validate(mfaVerifySchema), ctrl.verifyMFAController);

// MFA disable
router.post("/disable", validate(mfaDisableSchema), ctrl.disableMFAController);

// MFA regenerate backup codes
router.post("/regenerate-backup", validate(mfaRegenerateSchema), ctrl.regenerateBackupCodesController);

// MFA login challenge (public - no auth middleware)
router.post("/challenge", validate(mfaChallengeSchema), ctrl.verifyMFAChallengeController);

export default router;