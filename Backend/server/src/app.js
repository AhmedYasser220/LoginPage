const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");
const { CLIENT_ORIGIN } = require("./config/env");

const app = express();

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({limit: "10kb"}));
app.use(cookieParser());
app.use("/api", routes);
app.use(errorHandler);

module.exports = app;