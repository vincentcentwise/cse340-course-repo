import express from "express";

import {
  buildRegister,
  registerUser,
  registrationValidationRules,
  buildLogin,
  loginUser,
  logoutUser,
  buildDashboard
} from "../controllers/authController.js";

import { requireLogin } from "../middleware/auth.js";

const router = express.Router();

// Registration.
router.get("/register", buildRegister);
router.post("/register", registrationValidationRules, registerUser);

// Login and logout.
router.get("/login", buildLogin);
router.post("/login", loginUser);
router.post("/logout", requireLogin, logoutUser);

// Protected dashboard.
router.get("/dashboard", requireLogin, buildDashboard);

export default router;