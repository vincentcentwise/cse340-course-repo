import { getAllUsers } from "../models/users.js";

// Display all registered users to administrators.
export async function buildUsers(req, res, next) {
  try {
    const users = await getAllUsers();

    res.render("users", {
      title: "Manage Users | Community Connect",
      users
    });
  } catch (error) {
    next(error);
  }
}