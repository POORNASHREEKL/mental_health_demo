const Chat = require("../models/Chat");


// SIMPLE AI LOGIC
const generateResponse = (text) => {
  const lower = text.toLowerCase();

  if (lower.includes("suicide") || lower.includes("die")) {
    return {
      response:
        "I am really sorry you feel this way. Please contact a counselor immediately.",
      risk: "high",
    };
  }

  if (lower.includes("sad") || lower.includes("stress")) {
    return {
      response:
        "I understand things feel difficult. Try deep breathing or consider booking a counselor.",
      risk: "medium",
    };
  }

  return {
    response: "I'm glad you shared. Keep taking care of yourself.",
    risk: "low",
  };
};



// SEND MESSAGE
const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    const ai = generateResponse(message);

    const chat = await Chat.create({
      user: req.user.id,
      message,
      response: ai.response,
      risk: ai.risk,
    });

    res.json(chat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// GET MY CHAT HISTORY
const getMyChats = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user.id });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { sendMessage, getMyChats };
