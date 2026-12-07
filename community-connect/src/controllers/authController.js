import { body, validationResult } from "express-validator";

import {
  createUser,
  getUserByEmail,
  verifyPassword
} from "../models/users.js";

import { getProjectsByVolunteer } from "../models/projects.js";

// Registration validation.
export const registrationValidationRules = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required.")
    .bail()
    .isLength({ max: 100 })
    .withMessage("First name must not exceed 100 characters."),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required.")
    .bail()
    .isLength({ max: 100 })
    .withMessage("Last name must not exceed 100 characters."),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required.")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 8, max: 72 })
    .withMessage("Password must contain between 8 and 72 characters.")
];

// Display the registration page.
export function buildRegister(req, res) {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }

  res.render("register", {
    title: "Register | Community Connect",
    errors: [],
    values: {}
  });
}

// Process registration.
export async function registerUser(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("register", {
      title: "Register | Community Connect",
      errors: errors.array(),
      values: {
        firstName: req.body.firstName || "",
        lastName: req.body.lastName || "",
        email: req.body.email || ""
      }
    });
  }

  try {
    await createUser({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      password: req.body.password
    });

    req.flash("success", "Registration successful. You can now log in.");
    return res.redirect("/login");
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).render("register", {
        title: "Register | Community Connect",
        errors: [{ msg: "An account with that email address already exists." }],
        values: {
          firstName: req.body.firstName || "",
          lastName: req.body.lastName || "",
          email: req.body.email || ""
        }
      });
    }

    return next(error);
  }
}

// Display the login page.
export function buildLogin(req, res) {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }

  res.render("login", {
    title: "Login | Community Connect",
    errors: [],
    values: {}
  });
}

// Process login.
export async function loginUser(req, res, next) {
  const email = (req.body.email || "").trim();
  const password = req.body.password || "";

  if (!email || !password) {
    return res.status(400).render("login", {
      title: "Login | Community Connect",
      errors: [{ msg: "Enter both your email address and password." }],
      values: { email }
    });
  }

  try {
    const user = await getUserByEmail(email);

    // Use a generic message to avoid revealing whether an account exists.
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).render("login", {
        title: "Login | Community Connect",
        errors: [{ msg: "Invalid email address or password." }],
        values: { email }
      });
    }

    // Regenerate the session ID after authentication.
    req.session.regenerate((sessionError) => {
      if (sessionError) {
        return next(sessionError);
      }

      // Store only safe user information in the session.
      req.session.user = {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role
      };

      req.flash("success", "Welcome back!");
      return res.redirect("/dashboard");
    });
  } catch (error) {
    return next(error);
  }
}

// End the authenticated session.
export function logoutUser(req, res, next) {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("connect.sid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/"
    });

    return res.redirect("/login");
  });
}

// Display the protected dashboard and the user's volunteer projects.
export async function buildDashboard(req, res, next) {
  try {
    const volunteerProjects = await getProjectsByVolunteer(
      req.session.user.id
    );

    return res.render("dashboard", {
      title: "Dashboard | Community Connect",
      volunteerProjects
    });
  } catch (error) {
    return next(error);
  }
}