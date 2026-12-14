const express = require("express");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const router = express.Router();
router.post("/upload", upload.single("file"), (req, res) => {
  res.json({ filename: req.file.filename, size: req.file.size });
});
module.exports = router;
