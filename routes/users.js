const router = require("express").Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

router.post("/:id/follow", auth, async (req, res) => {
  await User.findByIdAndUpdate(req.userId, { $push: { following: req.params.id } });
  await User.findByIdAndUpdate(req.params.id, { $push: { followers: req.userId } });
  res.json("Followed");
});

router.post("/:id/unfollow", auth, async (req, res) => {
  await User.findByIdAndUpdate(req.userId, { $pull: { following: req.params.id } });
  await User.findByIdAndUpdate(req.params.id, { $pull: { followers: req.userId } });
  res.json("Unfollowed");
});

module.exports = router;
