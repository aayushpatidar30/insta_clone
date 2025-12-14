const router = require("express").Router();
const Post = require("../models/Post");
const User = require("../models/User");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
  const post = new Post({ ...req.body, user: req.userId });
  await post.save();
  res.json(post);
});

router.post("/:id/like", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const liked = post.likes.includes(req.userId);

  await Post.findByIdAndUpdate(req.params.id, {
    [liked ? "$pull" : "$push"]: { likes: req.userId }
  });

  res.json(liked ? "Unliked" : "Liked");
});

router.post("/:id/comment", auth, async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, {
    $push: { comments: { user: req.userId, text: req.body.text } }
  });
  res.json("Comment added");
});

router.get("/feed", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const posts = await Post.find({ user: { $in: user.following } })
    .populate("user", "username")
    .populate("comments.user", "username")
    .sort({ createdAt: -1 });

  res.json(posts);
});

module.exports = router;
