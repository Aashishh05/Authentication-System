import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validate";
import * as ctrl from "../controllers/session.controller";
import { revokeSessionSchema } from "../validators/session.validator";

const router = Router();

// All session routes require authentication
router.use(authenticate);

// Get all sessions
router.get("/", ctrl.getSessionsController);

// Revoke a specific session
router.delete("/:sessionId", validate(revokeSessionSchema), ctrl.revokeSessionController);

// Revoke all other sessions
router.delete("/", ctrl.revokeAllOtherSessionsController);

export default router;