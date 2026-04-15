const express = require("express");
const {
  bookAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, bookAppointment);
router.get("/", protect, getMyAppointments);

// counselor
router.get("/all", protect, getAllAppointments);
router.put("/:id", protect, updateAppointmentStatus);


module.exports = router;
