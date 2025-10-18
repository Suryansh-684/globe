// src/pages/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import dashboardBg from "../assets/dashboard.jpg";
import computerImg from "../assets/computer.jpg";
import multiplayerImg from "../assets/multiplayer.jpg";
import playwithfriendsImg from "../assets/playwithfriends.jpg";
import onlineImg from "../assets/online.jpg";
import searchImg from "../assets/search.jpg";

const Dashboard = () => {
  const navigate = useNavigate();

  const buttonStyle = {
    width: "200px",
    height: "150px",
    backgroundColor: "#fff",
    border: "none",
    borderRadius: "16px",
    fontSize: "48px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: 0,
    boxShadow: "0 8px 32px 0 rgba(30, 60, 120, 0.25), 0 2px 8px 0 rgba(0,0,0,0.18)",
    transition: "box-shadow 0.2s, transform 0.2s",
  };

  const hoverEffect = (e, isHover) => {
    if (isHover) {
      e.currentTarget.style.boxShadow = "0 12px 36px 0 rgba(30, 60, 120, 0.35), 0 4px 16px 0 rgba(0,0,0,0.22)";
      e.currentTarget.style.transform = "scale(1.04)";
    } else {
      e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(30, 60, 120, 0.25), 0 2px 8px 0 rgba(0,0,0,0.18)";
      e.currentTarget.style.transform = "scale(1)";
    }
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      minHeight: "100vh",
      minWidth: "100vw",
      backgroundImage: `url(${dashboardBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      textAlign: "center",
      border: "none",
      outline: "none"
    }}>
      <h1 style={{
        fontSize: "40px",
        marginBottom: "20px",
        marginTop: "30px",
        color: "#fff",
        fontWeight: "bold",
        textShadow: "0 4px 16px #005bea88, 0 2px 8px rgba(0,0,0,0.3)"
      }}>
        🌍 Welcome to Around the Globe
      </h1>
      <div style={{ fontSize: "16px", color: "#fff", marginBottom: "10px", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
        Get ready to board the ship of exploration!!!
      </div>
      <p style={{ marginBottom: "30px", fontSize: "18px" }}>
        Choose a mode to start playing!
      </p>

      <div style={{ width: "820px", position: "relative" }}>
        {/* === FIRST ROW === */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "80px"
        }}>
          {/* Play with Computer */}
          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => navigate("/game/computer")}
              style={buttonStyle}
              onMouseOver={e => hoverEffect(e, true)}
              onMouseOut={e => hoverEffect(e, false)}
            >
              <img src={computerImg} alt="Computer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
            <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "bold", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
              Computer
            </div>
          </div>

          {/* Multiplayer */}
          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => navigate("/multiplayer")}
              style={buttonStyle}
              onMouseOver={e => hoverEffect(e, true)}
              onMouseOut={e => hoverEffect(e, false)}
            >
              <img src={multiplayerImg} alt="Multiplayer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
            <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "bold", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
              Multiplayer
            </div>
          </div>
        </div>

        {/* === SECOND ROW - positioned at 33%, 66%, 99% === */}
        <div style={{ position: "relative", height: "200px" }}>
          {/* Online at 33% */}
          <div style={{
            position: "absolute",
            left: "98%",
            transform: "translateX(-50%)",
            textAlign: "center"
          }}>
            <button
              style={buttonStyle}
              onMouseOver={e => hoverEffect(e, true)}
              onMouseOut={e => hoverEffect(e, false)}
            >
              <img src={onlineImg} alt="Online" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
            <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "bold", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
              Online
            </div>
          </div>

          {/* Search Place at 66% */}
          <div style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center"
          }}>
            <button
              onClick={() => navigate("/search")}
              style={buttonStyle}
              onMouseOver={e => hoverEffect(e, true)}
              onMouseOut={e => hoverEffect(e, false)}
            >
              <img src={searchImg} alt="Search Place" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
            <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "bold", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
              Search Place
            </div>
          </div>

          {/* Play with Friends at 99% */}
          <div style={{
            position: "absolute",
            right: "77%",
            transform: "translateX(-50%)",
            textAlign: "center"
          }}>
            <button
              style={buttonStyle}
              onMouseOver={e => hoverEffect(e, true)}
              onMouseOut={e => hoverEffect(e, false)}
            >
              <img src={playwithfriendsImg} alt="Play with Friends" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
            <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "bold", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
              Play with Friends
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
