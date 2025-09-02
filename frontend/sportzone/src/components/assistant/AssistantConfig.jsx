import { createChatBotMessage } from "react-chatbot-kit";
import React from "react";

const quickExamples = [
  "Je veux des protéines pour la sèche",
  "Je cherche des vêtements pour femme",
  "Quels accessoires pour la musculation à la maison ?",
  "Je veux un banc de musculation",
  "Je veux une whey goût chocolat",
  "Je veux des haltères pour la maison",
 
  "Je veux des protéines vegan",
  "Je veux des disques de musculation",
 
  "Je veux des chaussures de sport",
  "Je veux un pack protéines solde",
  "Je veux une brassière de sport",
  "Je veux des accessoires pour triceps",
  "Je veux un banc à biceps",
  "Je veux des vêtements respirants",
  "Je veux des accessoires pour le dos",
  "Je veux des protéines sans gluten",
  "Je veux un ensemble sport bordeaux",
  "Je veux des accessoires pour abdos",
];

const QuickQuestions = (props) => (
  <div style={{ marginTop: 8 }}>
    <div style={{ fontWeight: 700, marginBottom: 8, color: "#d23f57", fontSize: 16 }}>
      Questions rapides :
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {quickExamples.map((ex, i) => (
        <button
          key={i}
          onClick={() => props.actionProvider.handleQuickQuestion(ex)}
          style={{
            background: "#ffd600",
            color: "#d23f57",
            border: "none",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 14,
            cursor: "pointer",
            fontWeight: 500,
            marginBottom: 4,
            boxShadow: "0 1px 4px #0001",
          }}
        >
          {ex}
        </button>
      ))}
    </div>
    <div style={{ fontSize: 13, color: "#888", marginTop: 10 }}>
      (Cliquez sur une question ou tapez la vôtre)
    </div>
  </div>
);


function BotAvatar() {
  return (
    <div style={{
      background: "#d23f57",
      color: "#fff",
      borderRadius: "50%",
      width: 38,
      height: 38,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
      fontSize: 20,
      border: "2px solid #fff"
    }}>
      🤖
    </div>
  );
}

const config = {
  botName: "Coach IA",
  initialMessages: [
    createChatBotMessage("👋 Bonjour ! Pose-moi ta question ou choisis une suggestion ci-dessous pour trouver le meilleur produit sport ou nutrition."),
    createChatBotMessage("Voici des exemples de questions :", {
      widget: "quickQuestions"
    })
  ],
  widgets: [
    {
      widgetName: "quickQuestions",
      widgetFunc: (props) => <QuickQuestions {...props} />,
      mapStateToProps: [],
    }
  ],
  customStyles: {
    botMessageBox: { backgroundColor: "#d23f57" },
    chatButton: { backgroundColor: "#ffd600" },
  },
  customComponents: {
    botAvatar: (props) => <BotAvatar {...props} />
  }
};

export default config;