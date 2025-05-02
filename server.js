require('dotenv').config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const openapiSpecification = require("./app/docs/swagger");
const swaggerUi = require("swagger-ui-express");
const { requestLogger, errorLogger } = require('./app/services/logger.service');
const { errorHandler, notFoundHandler } = require('./app/middleware/error.middleware');

const app = express();

// Basic middleware
app.use(cors());
app.use(morgan(process.env.LOG_FORMAT || 'combined'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Custom logging middleware
app.use(requestLogger);

// API Documentation
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpecification));

// Health checks (should be before authentication)
require("./app/routes/health.server.route")(app);

// Routes
require("./app/routes/user.server.route")(app);
require("./app/routes/activity.server.route")(app);
require("./app/routes/profile.server.route")(app);
require("./app/routes/rankings.server.route")(app);

// Error handling
app.use(errorLogger);
app.use(errorHandler);

// 404 handler
app.use(notFoundHandler);

// Server configuration
const PORT = process.env.PORT || 3333;
const HOST = process.env.HOST || '0.0.0.0';

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`);
    console.log(`Documentation available at http://${HOST}:${PORT}/docs`);
});
