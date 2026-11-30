const router = require("express").Router();
const rateLimit = require("../middleware/rateLimit");
const { contactRules } = require("../validators/contact.validator");
const { createEnquiry } = require("../controllers/contact.controller");

router.post("/", rateLimit({ limit: 5 }), contactRules, createEnquiry);

module.exports = router;
