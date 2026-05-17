import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";

function Home() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const [chatId, setChatId] = useState(
  Date.now().toString());

  const chatEndRef = useRef(null);

  // Protect Route
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, []);

  // Fetch Chats
  useEffect(() => {
    const fetchChats = async () => {
      try {
        const email = localStorage.getItem("email");

        const response = await fetch(
          `https://ai-mentor-backend-luax.onrender.com/chat-history/${email}`
        );

        const data = await response.json();

        setChat(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchChats();
  }, []);

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const currentMessage = message;

    const userMessage = {
      sender: "user",
      text: currentMessage,
    };

    setChat((prev) => [...prev, userMessage]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("https://ai-mentor-backend-luax.onrender.com/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
        }),
      });

      const data = await response.json();

      const botMessage = {
        sender: "bot",
        text: data.reply,
      };

      setChat((prev) => [...prev, botMessage]);

      // Save User Message
      await fetch("https://ai-mentor-backend-luax.onrender.com/chat-history/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatId,
          title: currentMessage,
          userEmail: localStorage.getItem("email"),
          sender: "user",
          text: currentMessage,
        }),
      });

      // Save Bot Message
      await fetch("https://ai-mentor-backend-luax.onrender.com/chat-history/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatId,
          userEmail: localStorage.getItem("email"),
          sender: "bot",
          text: data.reply,
       }),
      });

    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-white">

      {/* Sidebar */}
      <div className="w-[260px] bg-[#020617] border-r border-gray-800 p-4 flex flex-col">

        <h1 className="text-2xl font-bold mb-6">
          AI Mentor
        </h1>

        <button
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg mb-4"
          onClick={() => {
            setChat([]);
            setChatId(Date.now().toString());
          }}
        >
          + New Chat
        </button>

        <button
          className="bg-red-600 hover:bg-red-700 p-3 rounded-lg"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("email");

            navigate("/login");
          }}
        >
          Logout
        </button>

        <div className="mt-8 text-sm text-gray-400">
          Logged in as:
          <br />
          {localStorage.getItem("email")}
        </div>
        <div className="mt-8">
  <h2 className="text-gray-400 text-sm mb-3">
    Recent Chats
  </h2>

  <div className="space-y-2 max-h-[300px] overflow-y-auto">

    {[
  ...new Map(
    chat
      .filter((msg) => msg.sender === "user")
      .map((msg) => [msg.chatId, msg])
  ).values(),
].map((msg, index) => (
  <div
  key={index}
  className="bg-gray-800 p-3 rounded-lg text-sm cursor-pointer hover:bg-gray-700 flex justify-between items-center"
>
  <div
    onClick={() => {
      const filteredChats = chat.filter(
        (c) => c.chatId === msg.chatId
      );

      setChat(filteredChats);
    }}
    className="flex-1"
  >
    {msg.title || msg.text}
  </div>

  <button
    onClick={async () => {
      try {
        await fetch(
          `https://ai-mentor-backend-luax.onrender.com/chat-history/${msg.chatId}`,
          {
            method: "DELETE",
          }
        );

        window.location.reload();
      } catch (error) {
        console.log(error);
      }
    }}
    className="ml-2 text-red-400 hover:text-red-600"
  >
    ✕
  </button>
</div>
))}
  </div>
</div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="p-5 border-b border-gray-800 text-2xl font-bold">
          AI Student Mentor
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {chat.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] p-4 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-blue-600"
                    : "bg-gray-800"
                }`}
              >
                <ReactMarkdown>
                  {msg.text}
                </ReactMarkdown>
              </div>
            </div>
          ))}

          {loading && (
  <div className="bg-gray-800 w-fit px-4 py-3 rounded-xl flex gap-1">
    <span className="animate-bounce">.</span>
    <span
      className="animate-bounce"
      style={{ animationDelay: "0.2s" }}
    >
      .
    </span>
    <span
      className="animate-bounce"
      style={{ animationDelay: "0.4s" }}
    >
      .
    </span>
  </div>
)}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input */}
        <div className="p-5 border-t border-gray-800 flex gap-3">

          <input
            type="text"
            placeholder="Ask anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            className="flex-1 p-4 rounded-xl bg-gray-800 outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;