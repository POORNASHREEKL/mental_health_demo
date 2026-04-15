const Mood = require("../models/Mood");


// ADD MOOD
const addMood = async (req, res) => {
  try {
    const mood = await Mood.create({
      user: req.user.id,
      mood: req.body.mood,
    });

    res.json(mood);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET MY MOODS
const getMoods = async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.user.id });
    res.json(moods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { addMood, getMoods };
