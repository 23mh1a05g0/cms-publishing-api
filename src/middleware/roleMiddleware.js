exports.authorOnly = (req, res, next) => {

  if (req.user.role !== "author" && req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  next();
};