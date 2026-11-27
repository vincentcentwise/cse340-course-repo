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
router.use(requireRole("admin"));

router.get("/new-organization", buildNewOrganization);
router.post("/new-organization", organizationValidationRules, createOrganizationHandler);

router.get("/edit-organization/:id", buildEditOrganization);
router.post("/edit-organization/:id", organizationValidationRules, editOrganizationHandler);

export default router;
