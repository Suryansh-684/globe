const fs = require('fs');
const path = require('path');

// Load names from files
const namesFilePath = path.join(__dirname, '../data/names.csv');
const locationsFilePath = path.join(__dirname, '../data/location.json');

let allNames = [];
let locationsData = [];

try {
  const csvData = fs.readFileSync(namesFilePath, 'utf-8');
  allNames = csvData.split(/\r?\n/).map(line => line.trim()).filter(Boolean); // ⬅ keep original case & accents
} catch (err) {
  console.error('Error reading names.csv:', err);
}

try {
  const locationData = fs.readFileSync(locationsFilePath, 'utf-8');
  locationsData = JSON.parse(locationData);
} catch (err) {
  console.error('Error reading location.json:', err);
}

let usedNames = [];

// 🔧 Normalize string (for internal logic)
function normalizeStringForChain(text) {
  if (!text) return "";
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")   // remove accent marks
    .replace(/[^a-zA-Z\s]/g, "")       // remove non-English symbols
    .trim()
    .toLowerCase();
}

// Helper to check ASCII-only
function isAsciiOnly(text) {
  return /^[A-Za-z\s]+$/.test(text);
}

// Find coordinates
const findCoordinates = (name) => {
  const location = locationsData.find(loc => loc.name.toLowerCase() === name.toLowerCase());
  return location ? { latitude: location.latitude, longitude: location.longitude } : null;
};

// Reset game
exports.resetGame = (req, res) => {
  usedNames = [];
  res.json({ success: true });
};

// ✅ Validate user input (uses normalized letter)
exports.validateInput = (req, res) => {
  let { name, letter } = req.body;

  if (!name || !letter) {
    return res.status(400).json({ valid: false, reason: "Missing name or letter" });
  }

  const normalizedName = normalizeStringForChain(name);
  const normalizedLetter = normalizeStringForChain(letter);

  if (!normalizedName) {
    return res.json({ valid: false, reason: "Invalid or empty name" });
  }

  if (!isAsciiOnly(normalizedName)) {
    return res.json({ valid: false, reason: "Please use only English letters (A-Z)." });
  }

  if (usedNames.includes(normalizedName)) {
    return res.json({ valid: false, reason: "Name already used" });
  }

  // Match ignoring accents
  const matched = allNames.find(
    item => normalizeStringForChain(item) === normalizedName
  );
  if (!matched) {
    return res.json({ valid: false, reason: "Invalid name" });
  }

  if (!normalizedName.startsWith(normalizedLetter)) {
    return res.json({ valid: false, reason: `Name must start with '${normalizedLetter}'` });
  }

  usedNames.push(normalizedName);

  const location = locationsData.find(loc => normalizeStringForChain(loc.name) === normalizedName);
  const coordinates = location ? { latitude: location.latitude, longitude: location.longitude } : null;

  res.json({ valid: true, coordinates });
};

// ✅ Get computer move (return both displayName + normalizedName)
exports.getComputerMove = (req, res) => {
  const letter = normalizeStringForChain(req.params.letter);

  // Find possible names starting with that normalized letter
  const possible = allNames.filter(
    (item) =>
      normalizeStringForChain(item).startsWith(letter) &&
      !usedNames.includes(normalizeStringForChain(item))
  );

  if (possible.length === 0) {
    return res.json({ answer: null });
  }

  let lastComputerAnswer = usedNames.length > 0 ? usedNames[usedNames.length - 1] : null;
  let filtered = possible;
  if (possible.length > 1 && lastComputerAnswer) {
    filtered = possible.filter(item => normalizeStringForChain(item) !== lastComputerAnswer);
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);
  const displayName = filtered[randomIndex]; // keep real version for UI
  const normalizedName = normalizeStringForChain(displayName);

  usedNames.push(normalizedName);

  const location = locationsData.find(loc => normalizeStringForChain(loc.name) === normalizedName);
  const coordinates = location ? { latitude: location.latitude, longitude: location.longitude } : null;

  // Return answer for frontend compatibility
  res.json({
    answer: displayName,
    coordinates
  });
};

// Get location coordinates
exports.getLocationCoordinates = (req, res) => {
  const name = req.params.name;
  const coordinates = findCoordinates(name);
  res.json({ coordinates });
};
