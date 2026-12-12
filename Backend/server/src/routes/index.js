const router = require("express").Router();
router.use("/auth", require("./routes"));
module.exports = router;
