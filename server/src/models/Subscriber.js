const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150, unique: true },
    source: { type: String, trim: true, maxlength: 60, default: "footer" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Subscriber", subscriberSchema);
