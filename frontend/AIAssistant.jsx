import React, { useState, useEffect } from "react";
import axios from "axios";

const AIAssistant = () => {
const [messages, setMessages] = useState([]);

useEffect(() => {
fetchHistory();
}, []);

const fetchHistory = async () => {
try {
const res = await axios.get(
"http://localhost:8000/api/v1/chats",
{
withCredentials: true,
}
);

  setMessages(res.data);
} catch (error) {
  console.log(error);
}

};

const deleteChat = async (id) => {
try {
await axios.delete(
  `http://localhost:8000/api/v1/chats/${id}`,
{
withCredentials: true,
}
);

  fetchHistory();
} catch (error) {
  console.log(error);
}

};

return (
  <div>
    <h2>Chat History</h2>

  {messages.map((chat) => (
    <div key={chat._id}>
      <p><strong>Question:</strong> {chat.question}</p>
      <p><strong>Answer:</strong> {chat.answer}</p>

      <button onClick={() => deleteChat(chat._id)}>
        Delete
      </button>

      <hr />
    </div>
  ))}
</div>

);
};

export default AIAssistant;