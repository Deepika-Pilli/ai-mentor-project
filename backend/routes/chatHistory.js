const express = require("express");
const router = express.Router();

const Chat = require("../models/Chat");

router.post("/save", async (req, res) => {
  try {
    const { chatId, title, userEmail, sender, text } = req.body;

    const newChat = new Chat({
      chatId,
      title,
      userEmail,
      sender,
      text,
    });

    await newChat.save();

    res.json({ message: "Chat saved" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to save chat" });
  }
});

router.get("/:email", async (req, res) => {
  try {
    const chats = await Chat.find({
      userEmail: req.params.email,
    });

    res.json(chats);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

router.delete("/:chatId", async (req, res) => {
  try {
    await Chat.deleteMany({
      chatId: req.params.chatId,
    });

    res.json({
      message: "Chat deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Delete failed",
    });
  }
});

module.exports = router;