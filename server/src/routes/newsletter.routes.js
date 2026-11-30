const router = require("express").Router();
const rateLimit = require("../middleware/rateLimit");
const { newsletterRules } = require("../validators/extra.validator");
const { subscribe } = require("../controllers/newsletter.controller");

router.post("/", rateLimit({ limit: 5 }), newsletterRules, subscribe);

module.exports = router;
