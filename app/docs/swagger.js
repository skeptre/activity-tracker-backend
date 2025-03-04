const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "Activity tracker backend API",
      version: "1.0.0",
      description: "A backend API for an activity tracking application",
    },

    tags: [
      {
        name: "User management",
        description: "Endpoints for user account management",
      },
      {
        name: "Activity management/Workouts",
        description: "Endpoints for workout tracking",
      },
      {
        name: "Activity management/Weight",
        description: "Endpoints for weight tracking",
      },
      {
        name: "Activity management/Goals",
        description: "Endpoints for goal tracking",
      },
    ],
  },

  apis: ["./app/routes/*.js"],
};

const openapiSpecification = swaggerJsdoc(options);

module.exports = openapiSpecification;
