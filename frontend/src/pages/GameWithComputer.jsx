// src/pages/GameWithComputer.jsx

import React, { useState } from "react";
import computerBg from "../assets/computerbg.jpg";
import OfflineGlobe from "../components/OfflineGlobe";

const API_URL = "http://localhost:5000/computer";

const GameWithComputer = () => {
  const [userInput, setUserInput] = useState("");
  const [globePlace, setGlobePlace] = useState("");
  const [globeCoordinates, setGlobeCoordinates] = useState(null);
  const [computerAnswer, setComputerAnswer] = useState("");
  const [messages, setMessages] = useState([
    "🎮 Game Started! Your turn with letter S",
  ]);
  const [currentLetter, setCurrentLetter] = useState("s");
  const [gameOver, setGameOver] = useState(false);
  const [error, setError] = useState("");

  // Reset game state (optional: call /reset on backend)
  const resetGame = async () => {
    await fetch(`${API_URL}/reset`, { method: "POST" });
    setUserInput("");
    setComputerAnswer("");
    setGlobePlace("");
    setGlobeCoordinates(null);
    setMessages(["🎮 Game Started! Your turn with letter S"]);
    setCurrentLetter("s");
    setGameOver(false);
    setError("");
  };

  const handleSubmit = async () => {
    setError("");
    if (!userInput.trim()) return;
    
    // 1. Validate user input
    const res = await fetch(`${API_URL}/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: userInput.trim(), letter: currentLetter })
    });
    const data = await res.json();
    if (!data.valid) {
      setError(data.reason || "Invalid input");
      return;
    }
    
    // Focus globe on user input with coordinates
    setGlobePlace(userInput.trim());
    if (data.coordinates) {
      setGlobeCoordinates(data.coordinates);
    }
    
    setMessages((prev) => [...prev, `🧍 You: ${userInput.trim()}`]);
    
    // 2. Get computer move
    const lastLetter = userInput.trim().slice(-1).toLowerCase();
    const compRes = await fetch(`${API_URL}/computer-move/${lastLetter}`);
    const compData = await compRes.json();
    if (compData.answer) {
      setComputerAnswer(compData.answer);
      setMessages((prev) => [...prev, `🤖 Computer: ${compData.answer}`]);
      setCurrentLetter(compData.answer.slice(-1).toLowerCase());
      
      // Focus globe on computer answer after delay
      setTimeout(() => {
        setGlobePlace(compData.answer);
        if (compData.coordinates) {
          setGlobeCoordinates(compData.coordinates);
        }
      }, 2000);
    } else {
      setComputerAnswer("");
      setMessages((prev) => [...prev, "🤖 Computer: No more answers. You win!"]);
      setGameOver(true);
    }
    setUserInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        backgroundImage: `url(${computerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          marginLeft: "120px",
          marginTop: "100px",
          gap: "44px",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "2rem",
            textShadow: "0 2px 8px #005bea88",
            margin: 0,
          }}
        >
          Game With Computer
        </h2>
        {/* Computer's answer box */}
        <input
          type="text"
          value={computerAnswer}
          readOnly
          placeholder="Computer's answer will appear here"
          style={{
            padding: "12px",
            width: "440px",
            borderRadius: "7px",
            border: "1.5px solid #b3c6ff",
            fontSize: "18px",
            background: "#f4f8ff",
            color: "#333",
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        />
        {/* User input box */}
        <input
          type="text"
          placeholder={`Enter your answer starting with '${currentLetter.toUpperCase()}'...`}
          value={userInput}
          disabled={gameOver}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !gameOver) {
              handleSubmit();
            }
          }}
          style={{
            padding: "12px",
            width: "440px",
            borderRadius: "7px",
            border: "1.5px solid #b3c6ff",
            fontSize: "18px",
            background: "#fff",
            color: "#222",
            fontWeight: 500,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        />
        {error && <div style={{ color: "#ff4444", fontWeight: 600 }}>{error}</div>}
        <button
          onClick={handleSubmit}
          disabled={gameOver}
          style={{
            padding: "12px 32px",
            fontSize: "18px",
            backgroundColor: gameOver ? "#aaa" : "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "7px",
            cursor: gameOver ? "not-allowed" : "pointer",
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            alignSelf: "center",
            width: "180px",
          }}
        >
          {gameOver ? "Game Over" : "Submit"}
        </button>
        <button
          onClick={resetGame}
          style={{
            padding: "8px 24px",
            fontSize: "15px",
            backgroundColor: "#005bea",
            color: "white",
            border: "none",
            borderRadius: "7px",
            cursor: "pointer",
            fontWeight: 500,
            alignSelf: "center",
            width: "140px",
          }}
        >
          Restart
        </button>
        <div
          style={{
            width: "440px",
            textAlign: "left",
            color: "#fff",
            minHeight: "120px",
            maxHeight: "160px",
            overflowY: messages.length > 5 ? "auto" : "visible",
            display: "flex",
            flexDirection: "column-reverse",
          }}
        >
          {[...messages.slice(-5)].reverse().map((msg, idx) => (
            <p
              key={messages.length - 1 - idx}
              style={{
                margin: "8px 0",
                fontSize: "16px",
                textShadow: "0 1px 4px #005bea44",
              }}
            >
              {msg}
            </p>
          ))}
        </div>
      </div>
      {/* 3D Globe Section */}
      <div style={{ flex: 1, marginTop: "100px", marginLeft: "40px", maxWidth: 600 }}>
       
        <OfflineGlobe focusPlace={globePlace} coordinates={globeCoordinates} />
      </div>
    </div>
  );
};

export default GameWithComputer;