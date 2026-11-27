 // Require an authenticated session.
export function requireLogin(req, res, next) {
  if (!req.session.user) {
    req.flash("error", "Please log in to access that page.");
    return res.redirect("/login");
  }

  return next();
}

// Require one of the specified user roles.
export function requireRole(...allowedRoles) {
  return function (req, res, next) {
    if (!req.session.user) {
      req.flash("error", "Please log in to access that page.");
      return res.redirect("/login");
    }

    if (!allowedRoles.includes(req.session.user.role)) {
      req.flash("error", "You do not have permission to access that page.");
      return res.redirect("/dashboard");
    }

    return next();
  };
}