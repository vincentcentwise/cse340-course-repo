import express from "express";

import { buildUsers } from "../controllers/usersController.js";
import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Only administrators may view registered users.
router.get("/users", requireRole("admin"), buildUsers);

export default router;