const express = require("express");
const router = express.Router();

const {
  handleGenerateNewShortURL,
 handleGetAnalytics,
  handleGetOriginalURL,
} = require("../controllers/url.js");

router.post("/", handleGenerateNewShortURL);

router.get("/:shortId", handleGetOriginalURL);
router.get("/analytics/:shortId", handleGetAnalytics);
module.exports = router;
