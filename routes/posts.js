const router = require('express').Router();
const multer = require('multer');
const Post = require('../models/Post');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const post = new Post({ user: req.body.userId, caption: req.body.caption, image: req.file ? req.file.path : '' });
    await post.save();
    res.json(post);
  } catch (err) { res.status(500).json(err); }
});
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('user').sort({ createdAt: -1 });
  res.json(posts);
});
module.exports = router;
