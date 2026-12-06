// RECONSTRUCTED - fields taken from the Contact.jsx form
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.ContactMessage || mongoose.model("ContactMessage", contactSchema);
