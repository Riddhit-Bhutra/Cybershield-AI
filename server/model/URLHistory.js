// RECONSTRUCTED - fields taken from how routes/safeBrowsing.js saves a record
import mongoose from "mongoose";

const urlHistorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    url: { type: String, required: true },
    prediction: { type: String },
    source: { type: String },
    safe: { type: Boolean },
  },
  { timestamps: true }
);

export default mongoose.models.URLHistory || mongoose.model("URLHistory", urlHistorySchema);
