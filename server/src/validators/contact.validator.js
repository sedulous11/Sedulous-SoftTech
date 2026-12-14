const { body } = require("express-validator");

exports.contactRules = [
  body("name").trim().notEmpty().withMessage("Enter your name").isLength({ max: 100 }),
  body("email").trim().isEmail().withMessage("Enter a valid email address").normalizeEmail(),
  body("phone").optional({ values: "falsy" }).trim().matches(/^[+\d][\d\s-]{7,19}$/).withMessage("Enter a valid phone number"),
  body("company").optional({ values: "falsy" }).trim().isLength({ max: 120 }).withMessage("Company name is too long"),
  body("service").optional({ values: "falsy" }).trim().isLength({ max: 80 }),
  body("budget").optional({ values: "falsy" }).trim().isLength({ max: 40 }),
  body("timeline").optional({ values: "falsy" }).trim().isLength({ max: 40 }),
  body("message").trim().isLength({ min: 20, max: 3000 }).withMessage("Message should be 20–3000 characters"),
  // honeypot field: real users never fill it
  body("website").isEmpty().withMessage("Spam detected"),
];
