const Email_Regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidCredentials = (email, password) =>
  typeof email === "string" &&
  typeof password === "string" &&
  email.length <= 254 &&
  Email_Regex.test(email) &&
  password.length >= 8 &&
  password.length <= 72;
const validateCredentials = (req, res, next) => {
  const { email, password } = req.body;
  console.log(
    "validator got:",
    typeof email,
    typeof password,
    email?.length,
    password?.length,
  );
  if (!isValidCredentials(email, password))
    return res.status(400).json({ message: "Invalid email or password" });
  next();
};
module.exports = { validateCredentials };
