const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();

const Groq = require("groq-sdk");

const authRoutes = require("./routes/auth");

const chatHistoryRoutes = require("./routes/chatHistory");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log(error);
  });

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.use("/api/auth", authRoutes);
app.use("/chat-history", chatHistoryRoutes);

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const completion = await groq.chat.completions.create({
      messages: [
        {
  role: "system",
  content: `
You are an AI Student Mentor.

Always answer in clean markdown format.

Rules:
- Use headings
- Use bullet points
- Use bold text for important terms
- Keep answers structured
- Make responses student friendly
- Give concise but clear explanations
- Use examples when needed

Example format:

# Topic Name

## Definition
Explanation here

## Key Points
- Point 1
- Point 2

## Example
Example here
`,
},
        {
          role: "user",
          content: userMessage,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    const reply = completion.choices[0].message.content;

    res.json({
      reply,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});