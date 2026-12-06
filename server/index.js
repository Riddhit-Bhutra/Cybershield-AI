import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authrouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";
import scanRouter from "./routes/ScanRoutes.js";
import safeRouter from "./routes/safeBrowsing.js";
import ipqsrouter from "./routes/ipqsRoutes.js";
import hibpRouter from "./routes/hibp.js";
import breachRoutes from "./routes/breachRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import supportRoutes from "./routes/supportRoutes.js";
// import breachRoutes from "./breach.js";
const app = express();
// app.use(cors({credentials:true}));
app.use(cors({
  origin: "http://localhost:5173", // ← yaha apne frontend ka URL do
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
app.use(express.json());
app.use(cookieParser());
connectDB();
// app.use("/api/breach", breachRoutes);
app.use("/api/auth", authrouter);
app.use("/api/user", userRouter);
app.use("/api/scan", scanRouter);
app.use("/api/safe-browsing", safeRouter);
app.use("/api/ipqs", ipqsrouter);
app.use("/api/password", hibpRouter);
app.use("/api/breach", breachRoutes);
app.use("/api", reportRoutes);
app.use("/api/support", supportRoutes);
app.listen(4000, () => {
  console.log("Express server running on http://localhost:4000");
});
app.get("/", (req, res) => {
  res.send("Server is running , yayayaa");
});
