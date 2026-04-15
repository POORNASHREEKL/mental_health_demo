const express = require("express");
const { sendMessage, getMyChats } = require("../controllers/chatController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/", protect, getMyChats);

module.exports = router;
