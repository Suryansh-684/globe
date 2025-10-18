// backend/routes/login.js
const express = require('express');
const router = express.Router();
const { loginUser, signUpUser } = require('../controllers/loginController');

router.post('/signin', loginUser);
router.post('/signup', signUpUser);

module.exports = router;
