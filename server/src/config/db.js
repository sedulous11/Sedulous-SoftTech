const mongoose = require("mongoose");

/* Connects to MongoDB when MONGO_URI is set; the API still works without it */
async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI not set — enquiries will not be saved to a database.");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
  }
}

module.exports = connectDB;
