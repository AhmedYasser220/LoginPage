const bcrypt = require("bcrypt");
const User = require("../models/User");

const DUMMY_HASH = bcrypt.hashSync("dummyPassword", 12); //equalizes timing

exports.createUser = async (email, password) => {
  const passwordHash = await bcrypt.hash(password, 12);
  return User.create({ email, passwordHash });
};

exports.verifyCredentials = async (email, password) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  const match = await bcrypt.compare(
    password,
    user ? user.passwordHash : DUMMY_HASH,
  );
  return user && match ? user : null;
};

exports.findById = (id) => User.findById(id).select('email');
