import { useState } from "react";
import API from "../services/api";

function RiskChatAssistant({ clientProfile }) {

 const [messages, setMessages] = useState([]);
 const [input, setInput] = useState("");

 const sendMessage = async () => {

  if (!input) return;

  const userMessage = {
   role: "user",
   text: input
  };

  setMessages(prev => [...prev, userMessage]);

  try {

   const res = await API.post("/risk/chat", {
    message: input,
    clientProfile
   });

   const aiMessage = {
    role: "ai",
    text: res.data.reply
   };

   setMessages(prev => [...prev, aiMessage]);

   setInput("");

  } catch (err) {

   console.error(err);

  }

 };

 return (

  <div
   style={{
    marginTop: "30px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#fafafa"
   }}
  >

   <h3>AI Risk Chat Assistant 🤖</h3>

   <div
    style={{
     maxHeight: "220px",
     overflowY: "auto",
     marginBottom: "10px"
    }}
   >

    {messages.map((m, index) => (

     <div
      key={index}
      style={{
       textAlign: m.role === "user" ? "right" : "left",
       margin: "6px 0"
      }}
     >

      <span
       style={{
        padding: "8px 12px",
        borderRadius: "6px",
        background: m.role === "user" ? "#2563eb" : "#e5e7eb",
        color: m.role === "user" ? "#fff" : "#000",
        display: "inline-block"
       }}
      >
       {m.text}
      </span>

     </div>

    ))}

   </div>


   <div style={{ display: "flex", gap: "10px" }}>

    <input
     style={{
      flex: 1,
      padding: "8px"
     }}
     placeholder="Ask about this client's risk..."
     value={input}
     onChange={e => setInput(e.target.value)}
    />

    <button
     onClick={sendMessage}
     style={{
      background: "#2563eb",
      color: "#fff",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer"
     }}
    >
     Send
    </button>

   </div>

  </div>

 );

}

export default RiskChatAssistant;