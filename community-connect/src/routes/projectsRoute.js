import express from "express";
import {
  buildProjects,
  buildProjectDetail,
  volunteerForProject,
  removeVolunteerFromProject
} from "../controllers/projectsController.js";

import { requireLogin } from "../middleware/auth.js";

const router = express.Router();

router.post("/:id/volunteer", requireLogin, volunteerForProject);
router.post("/:id/unvolunteer", requireLogin, removeVolunteerFromProject);

router.get("/", buildProjects);
router.get("/:id", buildProjectDetail);

export default router;
