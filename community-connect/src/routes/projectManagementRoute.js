import express from "express";
import { requireRole } from "../middleware/auth.js";
import {
    buildProjectCategoryAssignment,
    saveProjectCategoryAssignment
} from "../controllers/projectCategoriesController.js";

import {
    buildNewProject,
    createProjectHandler,
    buildEditProject,
    editProjectHandler,
    projectValidationRules
} from "../controllers/projectsController.js";

const router = express.Router();

// Restrict all management routes to administrators.
// Admin access is applied to each management endpoint.

// Create project
router.get("/new-project", requireRole("admin"), buildNewProject);
router.post(
    "/new-project",
    requireRole("admin"),
    projectValidationRules,
    createProjectHandler
);

// Edit project
router.get("/edit-project/:id", requireRole("admin"), buildEditProject);
router.post(
    "/edit-project/:id",
    requireRole("admin"),
    projectValidationRules,
    editProjectHandler
);


// Assign categories to a project
router.get("/assign-categories/:id", requireRole("admin"), buildProjectCategoryAssignment);
router.post("/assign-categories/:id", requireRole("admin"), saveProjectCategoryAssignment);
export default router;