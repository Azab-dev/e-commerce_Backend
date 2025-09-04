import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./DB/connectionDB.js";
import { appRouter } from "./src/appRouter.js";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerOptions from "./swagger.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// connectDB
connectDB();

// middlewares
app.use(express.json());

// Swagger 
const swaggerDocs = swaggerJSDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

appRouter(app, express);

app.listen(port, () =>
  console.log(`🚀 Server running on http://localhost:${port}`)
);
