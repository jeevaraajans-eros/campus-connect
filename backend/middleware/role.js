module.exports = function(roles = []) {
  // roles can be a single role string (e.g. 'admin') or an array of roles (e.g. ['admin', 'staff'])
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    if (!req.user || (roles.length && !roles.includes(req.user.role))) {
      // User's role is not authorized
      return res.status(403).json({ msg: 'Access Denied: You do not have the required permissions' });
    }

    // Authentication and authorization successful
    next();
  };
};
