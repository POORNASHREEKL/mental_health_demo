const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Mood = require("../models/Mood");
const Journal = require("../models/Journal");
const Appointment = require("../models/Appointment");
const Chat = require("../models/Chat");


// ================= SYSTEM STATS =================
router.get("/stats", async (req, res) => {
  try {
    const students = await User.countDocuments({ role: "student" });
    const counselors = await User.countDocuments({ role: "counselor" });

    const moods = await Mood.countDocuments();
    const journals = await Journal.countDocuments();
    const appointments = await Appointment.countDocuments();
    const riskyChats = await Chat.countDocuments({ risk: "high" });

    res.json({
      students,
      counselors,
      moods,
      journals,
      appointments,
      riskyChats,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= MOOD DISTRIBUTION =================
router.get("/mood-distribution", async (req, res) => {
  try {
    const moods = await Mood.aggregate([
      {
        $group: {
          _id: "$mood",
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(moods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// HIGH RISK CHAT LIST
router.get("/risk-students", async (req, res) => {
  try {
    const chats = await Chat.find({ risk: "high" })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ALL APPOINTMENTS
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

// UPDATE APPOINTMENT STATUS
router.put("/appointments/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/students", async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/counselors", async (req, res) => {
  try {
    const counselors = await User.find({ role: "counselor" }).select("-password");
    res.json(counselors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});




module.exports = router;
