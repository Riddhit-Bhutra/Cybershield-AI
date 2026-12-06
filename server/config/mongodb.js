// RECONSTRUCTED (not in the project report)
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/phishx";
  mongoose.connection.on("connected", () => console.log("MongoDB connected"));
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.error("-> Start MongoDB locally, or put an Atlas URI in server/.env (MONGODB_URI)");
  }
};

export default connectDB;
