// RECONSTRUCTED - fields taken from the ReportUrl.jsx form
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reporterName: { type: String, default: "" },
    reporterEmail: { type: String, required: true },
    url: { type: String, required: true },
    category: { type: String, default: "phishing" },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.Report || mongoose.model("Report", reportSchema);
