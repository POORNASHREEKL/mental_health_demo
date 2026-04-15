const express = require("express");
const { addJournal, getJournals } = require("../controllers/journalController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, addJournal);
router.get("/", protect, getJournals);

module.exports = router;
