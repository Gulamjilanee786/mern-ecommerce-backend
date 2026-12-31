import express from "express";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";

//* importing routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import brandRoutes from "./routes/brand.routes.js";

//* express app instance
const app = express();

//* using middlewares
app.use(express.json());
app.use("/api/v1/uploads", express.static("uploads/"));

//* ping route
app.get("/", (_, res) => {
  res.status(200).json({
    message: "server is up & running",
    data: null,
    status: "success",
  });
});

//* using routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/brands", brandRoutes);

//* path not found
app.use((req, _, next) => {
  console.log("path not found");
  const error = new Error(`can not ${req.method} on ${req.path}`);
  error.statusCode = 404;
  error.status = "fail";
  next(error);
});

//* errorhandler
app.use(errorHandler);

export default app;
