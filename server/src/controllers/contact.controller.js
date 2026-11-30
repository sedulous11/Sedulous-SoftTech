const mongoose = require("mongoose");
const { validationResult } = require("express-validator");
const Enquiry = require("../models/Enquiry");
const { sendEnquiryMail } = require("../services/mail.service");

exports.createEnquiry = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  try {
    const { name, email, phone, service, message } = req.body;
    const data = { name, email, phone, service, message };

    let saved = false;
    if (mongoose.connection.readyState === 1) {
      await Enquiry.create(data);
      saved = true;
    }
    let mailed = false;
    try {
      mailed = await sendEnquiryMail(data);
    } catch (err) {
      console.error("Email failed:", err.message);
    }
    if (!saved && !mailed) console.log("Enquiry received (not stored — configure MONGO_URI or SMTP):", data);

    res.status(201).json({ message: "Thanks! We'll reply within one working day." });
  } catch (err) {
    next(err);
  }
};
