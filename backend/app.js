// backend/app.js
const express = require('express');
const cors = require('cors');

const loginRoutes = require('./routes/login');
const dashboardRoutes = require('./routes/dashboard');
const gameRoutes = require('./routes/gameWithComputer');
const multiplayerRoutes = require('./routes/multiplayer');
const searchRoutes = require('./routes/search');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/login', loginRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/computer', gameRoutes);
app.use('/multiplayer', multiplayerRoutes);
app.use('/search', searchRoutes);

// Default Route
app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
