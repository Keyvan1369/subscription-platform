import express from "express";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./modules/users/user.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import planRoutes from "./modules/plans/plan.routes.js";
import subscriptionRoutes from "./modules/subscriptions/subscription.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Subscription Platform API is running",
    timestamp: new Date().toISOString()
  });
});
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/subscriptions", subscriptionRoutes);

export default app;
