exports.verifyToken = (req, res, next) => {
  
  const userRole = req.headers['role'];

  if (!userRole) {
    return res.status(401).json({ error: 'No role provided in headers. Use key: role' });
  }

 
  req.user = { role: userRole };
  next();
};

exports.authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: `Forbidden: Your role (${req.user.role}) does not have permission.` 
      });
    }
    next();
  };
};