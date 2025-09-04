const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API Docs",
      version: "1.0.0",
      description: "API documentation with Swagger",
    },
  },
  apis: ["./src/modules/**/*.js"], 
};

export default swaggerOptions;
