const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const { authLimit} = require("../middleware/ratelimiter");
const { requireAuth } = require("../middleware/auth");
const { validateCredentials } = require("../validators/auth.validator");

router.post("/register", authLimit, validateCredentials, controller.register);
router.post("/login", authLimit, validateCredentials, controller.login);
router.post("/logout", requireAuth, controller.logout);
router.get("/me", requireAuth, controller.me);

module.exports = router;
