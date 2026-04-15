const express = require("express");
const { addMood, getMoods } = require("../controllers/moodController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, addMood);
router.get("/", protect, getMoods);

module.exports = router;
