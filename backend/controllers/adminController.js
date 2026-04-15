const User = require("../models/User");
const Mood = require("../models/Mood");
const Journal = require("../models/Journal");
const Appointment = require("../models/Appointment");


// DASHBOARD STATS
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const students = await User.countDocuments({ role: "student" });
    const counselors = await User.countDocuments({ role: "counselor" });

    const moods = await Mood.countDocuments();
    const journals = await Journal.countDocuments();
    const appointments = await Appointment.countDocuments();

    res.json({
      totalUsers,
      students,
      counselors,
      moods,
      journals,
      appointments,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getDashboardStats };
