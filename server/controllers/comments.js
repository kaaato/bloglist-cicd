const commentsRouter = require("express").Router();
const Comment = require("../models/comment");
const Blog = require("../models/blog");

commentsRouter.get("/:blogId/comments", async (request, response) => {
  const { blogId } = request.params;
  const comments = await Comment.find({ blog: blogId }).populate("user", {
    username: 1,
  });
  response.json(comments);
});

commentsRouter.post("/:blogId/comments", async (request, response) => {
  const { blogId } = request.params;
  const body = request.body;
  const user = request.user;
  console.log(user);

  if (!body.content) {
    return response.status(400).json({
      error: "an empty comment is not allowed",
      code: "VALIDATION_ERROR",
    });
  }

  if (body.content.length < 3) {
    return response.status(400).json({
      error: "comment needs at least 3 characters",
      code: "VALIDATION_ERROR",
    });
  }

  const blog = await Blog.findById(blogId);

  if (!blog) {
    return response.status(404).json({ error: "blog is not found" });
  }

  const comment = new Comment({
    content: body.content,
    blog: blog._id,
    user: user._id,
  });

  const savedComment = await comment.save();

  const populatedComment = await savedComment.populate([
    {
      path: "blog",
      select: {
        title: 1,
        author: 1,
        id: 1,
      },
    },
    {
      path: "user",
      select: {
        username: 1,
      },
    },
  ]);

  response.status(201).json(populatedComment);
});

commentsRouter.delete(
  "/:blogId/comments/:commentId",
  async (request, response) => {
    const { blogId, commentId } = request.params;
    const user = request.user;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return response.status(404).json({ error: "Blog not found" });
    }

    const comment = await Comment.findOneAndDelete({
      _id: commentId,
      blog: blogId,
      user: user._id,
    });

    if (!comment) {
      return response.status(404).json({ error: "Comment not found" });
    }

    response.status(204).end();
  },
);

module.exports = commentsRouter;
