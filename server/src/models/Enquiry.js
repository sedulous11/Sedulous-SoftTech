const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
    phone: { type: String, trim: true, maxlength: 20 },
    company: { type: String, trim: true, maxlength: 120 },
    service: { type: String, trim: true, maxlength: 80 },
    budget: { type: String, trim: true, maxlength: 40 },
    timeline: { type: String, trim: true, maxlength: 40 },
    attachment: { name: String, type: { type: String }, size: Number, data: Buffer },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Enquiry", enquirySchema);
