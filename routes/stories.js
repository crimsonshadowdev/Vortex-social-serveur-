const router = require('express').Router();
const multer = require('multer');
const Story = require('../models/Story');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const story = new Story({ user: req.body.userId, image: req.file.path });
    await story.save();
    res.json(story);
  } catch (err) { res.status(500).json(err); }
});
router.get('/', async (req, res) => {
  const stories = await Story.find({ expiresAt: { $gt: new Date() } }).populate('user');
  res.json(stories);
});
module.exports = router;
