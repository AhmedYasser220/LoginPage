require("dotenv").config();
const required = ["MONGO_URI", "JWT_SECRET", "CLIENT_ORIGIN"];
required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing env variable: ${key}`);
  }
});

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN,
  isproduction: process.env.NODE_ENV === "production",
};
