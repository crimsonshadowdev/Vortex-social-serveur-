const router = require('express').Router();
const User = require('../models/User');
router.post('/request', async (req, res) => {
  // Logique simplifiée : marque l'utilisateur comme certifié après une demande
  const user = await User.findById(req.body.userId);
  if (user) {
    user.certified = true;
    await user.save();
    res.json({ success: true });
  } else res.status(404).json('Utilisateur non trouvé');
});
module.exports = router;
