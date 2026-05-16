const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
{
  chatId: String,
  title: String,
  userEmail: String,
  sender: String,
  text: String,
},
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Chat", chatSchema);