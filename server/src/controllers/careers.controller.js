const mongoose = require("mongoose");
const { validationResult } = require("express-validator");
const Application = require("../models/Application");
const { sendApplicationMail } = require("../services/mail.service");

exports.apply = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  if (!req.file) return res.status(400).json({ message: "Please attach your resume (PDF or Word, up to 5 MB)." });
  try {
    const { name, email, phone, role, link, message } = req.body;
    const resume = { name: req.file.originalname, type: req.file.mimetype, size: req.file.size, data: req.file.buffer };
    const data = { name, email, phone, role, link, message };

    let saved = false;
    if (mongoose.connection.readyState === 1) {
      await Application.create({ ...data, resume });
      saved = true;
    }
    let mailed = false;
    try {
      mailed = await sendApplicationMail(data, resume);
    } catch (err) {
      console.error("Email failed:", err.message);
    }
    if (!saved && !mailed) console.log("Application received (not stored — configure MONGO_URI or SMTP):", data, resume.name);
    res.status(201).json({ message: "Application received. We'll get back to you within a week." });
  } catch (err) {
    next(err);
  }
};
