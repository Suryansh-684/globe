import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import GameWithComputer from "./pages/GameWithComputer";
import Multiplayer from "./pages/Multiplayer";
import Search from "./pages/Search";
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/search" element={<Search />} />
        <Route path="/game/computer" element={<GameWithComputer />} />
        <Route path="/multiplayer" element={<Multiplayer />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
