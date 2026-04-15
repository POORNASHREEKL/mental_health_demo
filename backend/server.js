const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.js");
const { protect } = require("./middleware/authMiddleware");
const moodRoutes = require("./routes/moodRoutes");
const journalRoutes = require("./routes/journalRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const chatRoutes = require("./routes/chatRoutes");
const counselorRoutes = require("./routes/counselorRoutes");




const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/moods", moodRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/counselor", counselorRoutes);

app.get("/", (req, res) => {
  res.send("MindCare API Running");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "You are authorized",
    user: req.user,
  });
});
