const router = require("express").Router();
const multer = require("multer");
const rateLimit = require("../middleware/rateLimit");
const { contactRules } = require("../validators/contact.validator");
const { createEnquiry } = require("../controllers/contact.controller");

/* optional project file: briefs, specs, wireframes or screenshots, up to 10 MB */
const ALLOWED = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/png",
  "image/jpeg",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    ALLOWED.includes(file.mimetype)
      ? cb(null, true)
      : cb(Object.assign(new Error("Attach a PDF, Word, PowerPoint, Excel, PNG or JPG file."), { status: 400 })),
});

/* accepts both JSON (no file) and multipart form data (with a file) */
const optionalFile = (req, res, next) =>
  upload.single("attachment")(req, res, (err) => {
    if (!err) return next();
    const msg = err.code === "LIMIT_FILE_SIZE" ? "The file must be 10 MB or smaller." : err.message;
    res.status(400).json({ message: msg });
  });

router.post("/", rateLimit({ limit: 5 }), optionalFile, contactRules, createEnquiry);

module.exports = router;
