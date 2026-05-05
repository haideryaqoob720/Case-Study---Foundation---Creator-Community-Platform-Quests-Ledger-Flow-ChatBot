const MAINTENANCE = process.env.MAINTENANCE || "false";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

module.exports = function (req, res, next) {
  if (false) {
    res.status(503).json({ message: "Service Unavailable" }); // Service Unavailable
  } else {
    next();
  }
};
