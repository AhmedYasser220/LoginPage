const app = require("./src/app");
const connectDB = require("./src/config/db");
const { PORT } = require("./src/config/env");

connectDB().then(() => {
  app.listen(PORT, "127.0.0.1", () =>
    console.log(`Server is running on port ${PORT}`),
  );
});
