import { Post } from "../models/post.model.js";

// Create a new post

const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;
    if (!name || !description || !age) {
      return res.status(400).json({ message: "All fields are required." });
    }
    const newPost = await Post.create({ name, description, age });
    await newPost.save();
    res.status(201).json({
      message: "Post created successfully.",
      post: newPost,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// read all posts

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json({
      message: "Posts retrieved successfully.",
      posts: posts,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// update a post

const updatePost = async (req, res) => {
  try {
    // basic validation to check if the body is empty

    // {name: x, description: y, age: z} -> ["name", "description", "age"]
    // {} = truthy
    if (Object.keys(req.body).length === 0) {
      return res
        .status(400)
        .json({ message: "No data provided to update the post." });
    }
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }
    await post.save();
    res.status(200).json({
      message: "Post updated successfully.",
      post: post,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// delete a post

const deletePost = async (req, res) => {
  try {
    const deletePost = await Post.findByIdAndDelete(req.params.id);
    if (!deletePost) {
      return res.status(404).json({ message: "Post not found." });
    }
    res.status(200).json({ message: "Post deleted successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

export { createPost };
export { getPosts };
export { updatePost };
export { deletePost };
