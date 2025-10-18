import React, { useState } from 'react';
import './Multiplayer.css';

const API_URL = 'http://localhost:5000/multiplayer';
const playerColors = ['#f8b400', '#00b894', '#0984e3', '#d63031'];

const Multiplayer = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [numPlayers, setNumPlayers] = useState(null);
  const [vsComputer, setVsComputer] = useState(false);
  const [gameState, setGameState] = useState(null);
  const [currentInput, setCurrentInput] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSelect = async (n, computer = false) => {
    try {
      const response = await fetch(`${API_URL}/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ numPlayers: n, vsComputer: computer })
      });
      const data = await response.json();
      if (data.success) {
        setNumPlayers(n);
        setVsComputer(computer);
        setGameState(data.gameState);
        setShowPopup(false);
        setMessage(`Player 1, enter a name to start!`);
      }
    } catch (err) {
      setError('Failed to start game');
    }
  };

  const handleSubmit = async () => {
    if (!currentInput.trim()) return;
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: currentInput.trim() })
      });
      const data = await response.json();
      
      if (data.success) {
        setGameState(prev => ({
          ...prev,
          currentPlayer: data.nextPlayer - 1,
          lastLetter: data.lastLetter,
          usedNames: data.usedNames
        }));
        setMessage(data.message);
        setCurrentInput('');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to submit answer');
    }
  };

  const resetGame = async () => {
    try {
      await fetch(`${API_URL}/reset`, { method: 'POST' });
      setShowPopup(true);
      setGameState(null);
      setCurrentInput('');
      setMessage('');
      setError('');
    } catch (err) {
      setError('Failed to reset game');
    }
  };

  const renderGame = () => {
    if (!gameState) return null;
    
    return (
      <div className="game-container">
        <div className="game-header">
          <h2>Multiplayer Game {vsComputer && '(vs Computer)'}</h2>
          <button onClick={resetGame} className="reset-btn">Reset Game</button>
        </div>
        
        <div className="game-info">
          <p className="message">{message}</p>
          {error && <p className="error">{error}</p>}
          <p>Used names: {gameState.usedNames?.join(', ') || 'None'}</p>
        </div>
        
        <div className="input-section">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={gameState.lastLetter ? `Enter name starting with '${gameState.lastLetter.toUpperCase()}'` : 'Enter any name'}
            className="game-input"
          />
          <button onClick={handleSubmit} className="submit-btn">Submit</button>
        </div>
      </div>
    );
  };

  return (
    <div className="multiplayer-page">
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Select Game Mode</h2>
            <button onClick={() => handleSelect(2)}>2 Players</button>
            <button onClick={() => handleSelect(3)}>3 Players</button>
            <button onClick={() => handleSelect(4)}>4 Players</button>
            <button onClick={() => handleSelect(2, true)}>vs Computer</button>
          </div>
        </div>
      )}
      {!showPopup && renderGame()}
    </div>
  );
};

export default Multiplayer;
