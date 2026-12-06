// RECONSTRUCTED - fields taken from how routes/breachRoutes.js saves a record
import mongoose from "mongoose";

const breachSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    email: { type: String, required: true },
    exposed: { type: Boolean, default: false },
    first_seen: { type: String, default: "N/A" },
    plain_text_password: { type: Boolean, default: false },
    source: { type: [String], default: [] },
    request_id: { type: String, default: "" },
    rawResponse: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.BreachRecord || mongoose.model("BreachRecord", breachSchema);
