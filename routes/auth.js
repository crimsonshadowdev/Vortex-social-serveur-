const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed });
    await user.save();
    const token = jwt.sign({ id: user._id }, 'vortex_secret');
    res.json({ token, user });
  } catch (err) { res.status(500).json(err); }
});
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json('Utilisateur non trouvé');
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json('Mot de passe incorrect');
    const token = jwt.sign({ id: user._id }, 'vortex_secret');
    res.json({ token, user });
  } catch (err) { res.status(500).json(err); }
});
module.exports = router;
