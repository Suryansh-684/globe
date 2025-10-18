import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginBg from "../assets/login.jpg";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    // Accept all email and password combinations (bypass backend)
    navigate("/dashboard");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!signupName || !signupEmail || !signupPassword) {
      alert("Please fill in all fields.");
      return;
    }
    alert("✅ Signup Successful");
    setShowSignup(false);
    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        backgroundImage: `url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        margin: 0,
        padding: 0,
        border: "none",
      }}
    >
      <form
        onSubmit={showSignup ? handleSignup : handleSubmit}
        style={{
          background: "none",
          padding: 0,
          borderRadius: 0,
          boxShadow: "none",
          minWidth: "320px",
          marginTop: "11cm"
        }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          <h2 style={{
            marginBottom: "10px",
            color: "#fff",
            textShadow: "0 4px 16px #b7410e, 0 2px 8px rgba(0,0,0,0.3)",
            textAlign: "left",
            marginLeft: "160px",
            fontSize: "2.7rem",
            fontWeight: "bold",
            letterSpacing: "2px",
            fontFamily: "'Segoe UI', 'Arial', sans-serif",
            position: "relative",
            zIndex: 1
          }}>{showSignup ? "Sign Up" : "Login"}</h2>
          <div style={{
            height: "6px",
            width: "90px",
            marginLeft: "160px",
            background: "linear-gradient(90deg, #b7410e 0%, #e6ccb2 100%)",
            borderRadius: "4px",
            boxShadow: "0 2px 8px #b7410e55"
          }}></div>
        </div>
        {showSignup ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
            <input
              type="text"
              placeholder="Name"
              value={signupName}
              onChange={e => setSignupName(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "16px",
                background: "#e6ccb2",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
            <input
              type="email"
              placeholder="Email"
              value={signupEmail}
              onChange={e => setSignupEmail(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "16px",
                background: "#e6ccb2",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
            <input
              type="password"
              placeholder="Password"
              value={signupPassword}
              onChange={e => setSignupPassword(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "16px",
                background: "#e6ccb2",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "16px",
                background: "#e6ccb2",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "16px",
                background: "#e6ccb2",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
          </div>
        )}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#2ebf91",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)"
          }}
        >
          {showSignup ? "Sign Up" : "Login"}
        </button>
        <div style={{ textAlign: "center", marginTop: "18px" }}>
          <span style={{ color: "#fff", fontSize: "15px" }}>
            {showSignup ? "Already have an account? " : "Don't have an account? "}
            <a
              href="#"
              style={{ color: "#fff", textDecoration: "underline", fontWeight: "bold", cursor: "pointer" }}
              onClick={e => { e.preventDefault(); setShowSignup(!showSignup); }}
            >
              {showSignup ? "Login" : "Sign up"}
            </a>
          </span>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
