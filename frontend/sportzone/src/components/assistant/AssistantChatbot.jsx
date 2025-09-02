import { useState } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./AssistantConfig";
import MessageParser from "./AssistantMessageParser";
import ActionProvider from "./AssistantActionProvider";

function AssistantChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
    
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 10000,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "#ffd600",
          border: "none",
          boxShadow: "0 4px 24px #0002",
          cursor: "pointer",
          fontSize: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
        aria-label={open ? "Fermer le chat" : "Ouvrir le chat"}
      >
        {open ? "×" : "💬"}
      </button>

      
      {open && (
        <div style={{
          position: "fixed", bottom: 90, right: 24, zIndex: 9999,
          boxShadow: "0 4px 24px #0002", borderRadius: 18, overflow: "hidden"
        }}>
          <Chatbot
            config={config}
            messageParser={MessageParser}
            actionProvider={ActionProvider}
          />
        </div>
      )}
    </>
  );
}

export default AssistantChatbot;