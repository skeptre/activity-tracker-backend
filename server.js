const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const openapiSpecification = require("./app/docs/swagger");
const swaggerUi = require("swagger-ui-express");

const app = express();
app.use(cors());

// server port
const HTTP_PORT = 3333;

app.listen(HTTP_PORT, '0.0.0.0', () => {
  console.log("Server running on port: " + HTTP_PORT);
  console.log("Server is listening on all interfaces (0.0.0.0)");
});

// middleware for logging
app.use(morgan("tiny"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpecification));

// test endpoint
app.get("/", (req, res) => {
  res.status(200).json({ status: "Alive" });
});

// endpoints go here
require("./app/routes/user.server.route")(app);
require("./app/routes/activity.server.route")(app);
require("./app/routes/profile.server.route")(app);

// default for any other request
app.use((req, res) => {
  res.status(404).json({ error_message: "page not found" });
});
