const { body } = require("express-validator");

exports.newsletterRules = [
  body("email").trim().isEmail().withMessage("Please enter a valid email address.").normalizeEmail().isLength({ max: 150 }),
  body("source").optional().trim().isLength({ max: 60 }).escape(),
];

exports.applicationRules = [
  body("name").trim().notEmpty().withMessage("Please enter your name.").isLength({ max: 100 }),
  body("email").trim().isEmail().withMessage("Please enter a valid email address.").normalizeEmail(),
  body("phone").optional({ values: "falsy" }).trim().matches(/^[0-9+\-\s()]{7,20}$/).withMessage("Please enter a valid phone number."),
  body("role").optional().trim().isLength({ max: 100 }),
  body("link").optional({ values: "falsy" }).trim().isURL().withMessage("Please enter a valid link (portfolio, GitHub or LinkedIn)."),
  body("message").optional().trim().isLength({ max: 3000 }).withMessage("Message is too long."),
];
