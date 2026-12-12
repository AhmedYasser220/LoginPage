const authservice = require("../services/auth.service");
const { signToken, cookieOptions } = require("../utils/token");

exports.register = async (req, res, next) => {
  try {
    await authservice.createUser(req.body.email, req.body.password);
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "email unavailable" });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const user = await authservice.verifyCredentials(
      req.body.email,
      req.body.password,
    );
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.cookie("token", signToken(user._id), cookieOptions);
    res.json({ message: "Login successful" });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    console.log("me userId:", req.userId);
    const user = await authservice.findById(req.userId);
    console.log("me user:", user);
    if (!user) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    res.json({ email: user.email });
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logout successful" });
};
