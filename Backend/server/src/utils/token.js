const jwt = require("jsonwebtoken");
const { JWT_SECRET, isProduction } = require("../config/env");

const signToken = (userId) =>
  jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: "15M" });
const verifyToken = (token) => jwt.verify(token, JWT_SECRET);

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "strict",
  maxAge: 15 * 60 * 1000, // 15 minutes
};

module.exports = {
  signToken,
  verifyToken,
  cookieOptions,
};
