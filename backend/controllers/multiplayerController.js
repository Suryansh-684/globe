const fs = require('fs');
const path = require('path');
const namesFilePath = path.join(__dirname, '../data/names.csv');
let allNames = [];
try {
  const csvData = fs.readFileSync(namesFilePath, 'utf-8');
  allNames = csvData.split(/\r?\n/).map(line => line.trim().toLowerCase()).filter(Boolean);
} catch (err) {
  console.error('Error reading names.csv:', err);
}

let gameState = {
  numPlayers: 0,
  currentPlayer: 0,
  usedNames: [],
  lastLetter: '',
  started: false,
  vsComputer: false
};

exports.startGame = (req, res) => {
  const { numPlayers, vsComputer } = req.body;
  if (![2,3,4].includes(numPlayers)) {
    return res.status(400).json({ success: false, message: 'Invalid number of players' });
  }
  gameState = {
    numPlayers,
    currentPlayer: 0,
    usedNames: [],
    lastLetter: '',
    started: true,
    vsComputer: vsComputer || false
  };
  res.json({ success: true, gameState });
};

exports.submitAnswer = (req, res) => {
  if (!gameState.started) {
    return res.status(400).json({ success: false, message: 'Game not started' });
  }
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ success: false, message: 'Missing name' });
  }
  const normalized = name.trim().toLowerCase();
  // Check if name is already used
  if (gameState.usedNames.includes(normalized)) {
    return res.json({ success: false, message: 'Name already used' });
  }
  // Check if name is valid
  if (!allNames.includes(normalized)) {
    return res.json({ success: false, message: 'Invalid name' });
  }
  // If not the first turn, check last letter rule
  if (gameState.usedNames.length > 0) {
    const last = gameState.usedNames[gameState.usedNames.length - 1];
    const lastLetter = last[last.length - 1];
    if (!normalized.startsWith(lastLetter)) {
      return res.json({ success: false, message: `Name must start with '${lastLetter}'` });
    }
  }
  // Add name to used list
  gameState.usedNames.push(normalized);
  // Update current player
  gameState.currentPlayer = (gameState.currentPlayer + 1) % gameState.numPlayers;
  // Get last letter for next player
  const lastLetter = normalized[normalized.length - 1];
  gameState.lastLetter = lastLetter;
  // Check if next player is computer
  if (gameState.vsComputer && gameState.currentPlayer === 1) {
    const computerName = getComputerMove();
    if (computerName) {
      gameState.usedNames.push(computerName);
      gameState.currentPlayer = (gameState.currentPlayer + 1) % gameState.numPlayers;
      gameState.lastLetter = computerName[computerName.length - 1];
      return res.json({
        success: true,
        computerMove: computerName,
        nextPlayer: gameState.currentPlayer + 1,
        lastLetter: gameState.lastLetter,
        usedNames: gameState.usedNames,
        message: `Computer played: ${computerName}. Your turn! Enter a name starting with '${gameState.lastLetter}'`
      });
    } else {
      return res.json({ success: false, message: 'Computer cannot find a valid name. You win!' });
    }
  }
  
  // Prepare response for next player
  res.json({
    success: true,
    nextPlayer: gameState.currentPlayer + 1, // 1-based index for UI
    lastLetter,
    usedNames: gameState.usedNames,
    message: `Player ${gameState.currentPlayer + 1}, enter a name starting with '${lastLetter}'`
  });
};

exports.getGameState = (req, res) => {
  res.json({ gameState });
};

const getComputerMove = () => {
  const requiredLetter = gameState.lastLetter;
  const availableNames = allNames.filter(name => 
    !gameState.usedNames.includes(name) &&
    (requiredLetter === '' || name.startsWith(requiredLetter))
  );
  return availableNames.length > 0 ? availableNames[Math.floor(Math.random() * availableNames.length)] : null;
};

exports.resetGame = (req, res) => {
  gameState = {
    numPlayers: 0,
    currentPlayer: 0,
    usedNames: [],
    lastLetter: '',
    started: false,
    vsComputer: false
  };
  res.json({ success: true });
};