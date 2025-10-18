import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import GameWithComputer from "./pages/GameWithComputer";
import Multiplayer from "./pages/Multiplayer";
import Search from "./pages/Search";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/game/computer" element={<GameWithComputer />} />
  <Route path="/search" element={<Search />} />
  {/* Fallback: if no route matches, redirect to / (login) */}
  <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/multiplayer" element={<Multiplayer />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
