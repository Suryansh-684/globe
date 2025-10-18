// backend/controllers/loginController.js

const loginUser = (req, res) => {
  const { email, password } = req.body;
  // 🔒 Dummy validation (replace with DB later)
  if (email === 'test@example.com' && password === '1234') {
    return res.status(200).json({ message: 'Login successful' });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
};

const signUpUser = (req, res) => {
  const { email, password } = req.body;
  // 💾 Dummy signup (replace with DB later)
  return res.status(201).json({ message: 'Signup successful' });
};

module.exports = { loginUser, signUpUser };
