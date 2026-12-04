import express from "express";
import { requireRole } from "../middleware/auth.js";

import {
  buildNewOrganization,
  createOrganizationHandler,
  buildEditOrganization,
  editOrganizationHandler,
  organizationValidationRules
} from "../controllers/organizationsController.js";

const router = express.Router();

// Restrict all management routes to administrators.
// Admin access is applied to each management endpoint.

router.get("/new-organization", requireRole("admin"), buildNewOrganization);
router.post("/new-organization", requireRole("admin"), organizationValidationRules, createOrganizationHandler);

router.get("/edit-organization/:id", requireRole("admin"), buildEditOrganization);
router.post("/edit-organization/:id", requireRole("admin"), organizationValidationRules, editOrganizationHandler);

export default router;
