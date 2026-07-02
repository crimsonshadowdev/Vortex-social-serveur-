const router = require('express').Router();
const User = require('../models/User');
router.put('/:userId', async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (user) {
    user.theme = req.body.theme;
    await user.save();
    res.json(user);
  } else res.status(404).json('Utilisateur non trouvé');
});
module.exports = router;
