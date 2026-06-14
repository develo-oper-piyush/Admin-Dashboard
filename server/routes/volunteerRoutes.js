const express = require("express");
const {
  createVolunteer,
  getVolunteers,
  getVolunteer,
  updateVolunteer,
  deleteVolunteer,
} = require("../controllers/volunteerController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createVolunteer);
router.get("/", protect, getVolunteers);
router.get("/:id", protect, getVolunteer);
router.patch("/:id", protect, updateVolunteer);
router.delete("/:id", protect, deleteVolunteer);

module.exports = router;
