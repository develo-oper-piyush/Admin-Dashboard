const express = require("express");
const { getSummary, exportCsv } = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/summary", protect, getSummary);
router.get("/csv", protect, exportCsv);

module.exports = router;
