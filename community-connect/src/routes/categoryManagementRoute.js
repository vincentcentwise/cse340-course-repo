import express from "express";
import { requireRole } from "../middleware/auth.js";

import {
  buildNewCategory,
  createCategoryHandler,
  buildEditCategory,
  editCategoryHandler,
  categoryValidationRules
} from "../controllers/categoriesController.js";

const router = express.Router();

// Restrict all management routes to administrators.
// Admin access is applied to each management endpoint.

router.get("/new-category", requireRole("admin"), buildNewCategory);
router.post("/new-category", requireRole("admin"), categoryValidationRules, createCategoryHandler);

router.get("/edit-category/:id", requireRole("admin"), buildEditCategory);
router.post("/edit-category/:id", requireRole("admin"), categoryValidationRules, editCategoryHandler);

export default router;
