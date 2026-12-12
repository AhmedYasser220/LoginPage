module.exports = (err, req, res, next) => {
  console.error(err); // log details server side only
  res.status(500).json({ message: "Internal Server Error" }); // never leak stack traces
};
