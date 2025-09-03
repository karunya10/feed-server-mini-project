const express = require("express");
const router = express.Router();

const Post = require("../models/post.model");

router.post("/", async (req, res, next) => {
  const { post } = req.body;
  console.log("🚀 ~ req.payload:", req.payload);
  try {
    const response = await Post.create({ post, owner: req.payload.user._id });
    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const response = await Post.find({}).populate("owner", "email name _id");

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

router.get("/:postid", async (req, res, next) => {
  const { postid } = req.params;
  try {
    const response = await Post.find({ postid });
    console.log(response);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

router.put("/:postid", async (req, res, next) => {
  const { postid } = req.params;
  try {
    const response = await Post.findByIdAndUpdate(postid, req.body, {
      new: true,
    });
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

router.delete("/:postid", async (req, res, next) => {
  const { postid } = req.params;
  try {
    const response = await Post.findByIdAndDelete(postid);
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
