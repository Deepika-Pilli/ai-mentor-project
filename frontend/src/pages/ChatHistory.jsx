import { useEffect, useState } from "react";

function ChatHistory() {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const email = localStorage.getItem("email");

        const response = await fetch(
          `https://ai-mentor-backend-luax.onrender.com/chat-history/${email}`
        );

        const data = await response.json();

        setChats(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchChats();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#020617",
        color: "white",
        padding: "30px",
      }}
    >
      <h1>Chat History</h1>

      {chats.map((chat, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "#1e293b",
            padding: "15px",
            borderRadius: "10px",
            marginTop: "15px",
          }}
        >
          <p>
            <strong>{chat.sender}</strong>
          </p>

          <p>{chat.text}</p>
        </div>
      ))}
    </div>
  );
}

export default ChatHistory;