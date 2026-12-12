const { verifyToken } = require("../utils/token");

exports.requireAuth = (req, res, next) => {
  console.log("cookies seen by server:", req.cookies);
  try {
    req.userId = verifyToken(req.cookies.token).sub;
    next();
  } catch (err) {
    console.log("auth failed:", err.message);
    res.status(401).json({ message: "unaunthenticated" });
  }
};
