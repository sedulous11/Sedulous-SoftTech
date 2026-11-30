const router = require("express").Router();
const multer = require("multer");
const rateLimit = require("../middleware/rateLimit");
const { applicationRules } = require("../validators/extra.validator");
const { apply } = require("../controllers/careers.controller");

const ALLOWED = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

/* resume is held in memory (max 5 MB), then saved to MongoDB and/or emailed */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    ALLOWED.includes(file.mimetype) ? cb(null, true) : cb(Object.assign(new Error("Resume must be a PDF or Word file."), { status: 400 })),
});

const single = (req, res, next) =>
  upload.single("resume")(req, res, (err) => {
    if (!err) return next();
    const msg = err.code === "LIMIT_FILE_SIZE" ? "Resume must be 5 MB or smaller." : err.message;
    res.status(400).json({ message: msg });
  });

router.post("/apply", rateLimit({ limit: 3 }), single, applicationRules, apply);

module.exports = router;
