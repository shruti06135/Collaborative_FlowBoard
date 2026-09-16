const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "FlowBoard API",
      version: "1.0.0",
      description: "REST API documentation for FlowBoard",
    },
    servers: [
      {
        url: process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5000}`,
      },
    ],
  },

  apis: ["./src/server.js"],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
