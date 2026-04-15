const Journal = require("../models/Journal");


// ADD JOURNAL
const addJournal = async (req, res) => {
  try {
    const entry = await Journal.create({
      user: req.user.id,
      text: req.body.text,
    });

    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET MY JOURNALS
const getJournals = async (req, res) => {
  try {
    const journals = await Journal.find({ user: req.user.id });
    res.json(journals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { addJournal, getJournals };
