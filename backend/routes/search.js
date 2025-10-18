const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const locationsPath = path.join(__dirname, '../data/location.json');

// Search endpoint: /search?q=query
router.get('/', (req, res) => {
  const query = (req.query.q || '').trim().toLowerCase();
  
  if (!query) {
    return res.json({ results: [], message: 'No search query provided' });
  }

  try {
    const data = JSON.parse(fs.readFileSync(locationsPath, 'utf-8'));
    const results = data.filter(location => 
      location.name && location.name.toLowerCase().includes(query)
    ).slice(0, 20);
    
    res.json({ results, count: results.length });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

module.exports = router;
