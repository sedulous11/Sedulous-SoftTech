const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
    phone: { type: String, trim: true, maxlength: 20 },
    role: { type: String, trim: true, maxlength: 100 },
    link: { type: String, trim: true, maxlength: 300 },
    message: { type: String, trim: true, maxlength: 3000 },
    resume: {
      name: String,
      type: String,
      size: Number,
      data: Buffer, // kept in the database so nothing is lost if email isn't set up
    },
    status: { type: String, enum: ["new", "shortlisted", "rejected", "hired"], default: "new" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Application", applicationSchema);
