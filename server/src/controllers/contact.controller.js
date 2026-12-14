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
    const { name, email, phone, company, service, budget, timeline, message } = req.body;
    const data = { name, email, phone, company, service, budget, timeline, message };
    const attachment = req.file
      ? { name: req.file.originalname, type: req.file.mimetype, size: req.file.size, data: req.file.buffer }
      : undefined;

    let saved = false;
    if (mongoose.connection.readyState === 1) {
      await Enquiry.create({ ...data, attachment });
      saved = true;
    }
    let mailed = false;
    try {
      mailed = await sendEnquiryMail(data, attachment);
    } catch (err) {
      console.error("Email failed:", err.message);
    }
    if (!saved && !mailed) console.log("Enquiry received (not stored — configure MONGO_URI or SMTP):", data, attachment?.name ?? "no file");

    res.status(201).json({ message: "Thanks! We'll reply within one working day." });
  } catch (err) {
    next(err);
  }
};
