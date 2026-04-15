const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");
const Chat = require("../models/Chat");
const User = require("../models/User");
const Mood = require("../models/Mood");
const Journal = require("../models/Journal");

/* ================= APPOINTMENTS ================= */

// GET ALL APPOINTMENTS
router.get("/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/student/:id/moods", async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.params.id })
      .sort({ createdAt: -1 });

    res.json(moods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.get("/student/:id/journals", async (req, res) => {
  try {
    const journals = await Journal.find({ user: req.params.id })
      .sort({ createdAt: -1 });

    res.json(journals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// MARK COMPLETED
router.put("/appointments/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= HIGH RISK ================= */

router.get("/risk-students", async (req, res) => {
  try {
    const risk = await Chat.find({ risk: "high" })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(risk);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;