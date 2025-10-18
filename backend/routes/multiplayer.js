const express = require('express');
const router = express.Router();
const multiplayerController = require('../controllers/multiplayerController');

// Start a new multiplayer game
router.post('/start', multiplayerController.startGame);

// Submit an answer for a player
router.post('/submit', multiplayerController.submitAnswer);

// Get current game state
router.get('/state', multiplayerController.getGameState);

// Reset the game
router.post('/reset', multiplayerController.resetGame);

module.exports = router;
