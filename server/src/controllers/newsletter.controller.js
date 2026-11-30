const mongoose = require("mongoose");
const { validationResult } = require("express-validator");
const Subscriber = require("../models/Subscriber");
const { sendSubscriberMail } = require("../services/mail.service");

exports.subscribe = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  try {
    const { email, source } = req.body;
    let saved = false;
    if (mongoose.connection.readyState === 1) {
      await Subscriber.updateOne({ email }, { $setOnInsert: { email, source } }, { upsert: true });
      saved = true;
    }
    let mailed = false;
    try {
      mailed = await sendSubscriberMail(email);
    } catch (err) {
      console.error("Email failed:", err.message);
    }
    if (!saved && !mailed) console.log("Newsletter signup (not stored — configure MONGO_URI or SMTP):", email);
    res.status(201).json({ message: "You're subscribed. Thanks for joining!" });
  } catch (err) {
    next(err);
  }
};
