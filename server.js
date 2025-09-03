const express = require("express");
const cors = require("cors");
const logger = require("morgan");
require("./config/index");
const isAuthenticated = require("./middleware/auth.middleware");
const app = express();

app.use(cors());
app.use(logger("dev"));
app.use(express.json({ extended: false }));

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/post", isAuthenticated, require("./routes/post.routes"));

const { routeExist, serverError } = require("../server/error-handling/index");

routeExist(app);
serverError(app);

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
