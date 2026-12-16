const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const Comment = require("../models/comment");

blogsRouter.get("/", async (request, response) => {
  const blogs = await Blog.find({}).populate("user", { username: 1, name: 1 });
  response.json(blogs);
});

blogsRouter.get("/:id", async (request, response) => {
  const blog = await Blog.findById(request.params.id);

  if (blog) {
    response.json(blog);
  } else {
    response.status(404).end();
  }
});

blogsRouter.post("/", async (request, response) => {
  const body = request.body;
  const user = request.user;

  if (!body.title) {
    return response.status(400).json({
      error: "title is missing",
      code: "VALIDATION_ERROR",
    });
  }

  if (!body.author) {
    return response.status(400).json({
      error: "author is missing",
      code: "VALIDATION_ERROR",
    });
  }

  if (!body.url) {
    return response.status(400).json({
      error: "url is missing",
      code: "VALIDATION_ERROR",
    });
  }

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes || 0,
    user: user._id,
  });

  user.blogs = user.blogs.concat(blog._id);
  await user.save();

  const savedBlog = await blog.save();
  const populatedBlog = await savedBlog.populate("user", {
    username: 1,
    name: 1,
    id: 1,
  });
  response.status(201).json(populatedBlog);
});

blogsRouter.delete("/:id", async (request, response) => {
  const id = request.params.id;
  const user = request.user;

  const hasUserCreated = user.blogs.some((b) => b.toString() === id);

  if (!hasUserCreated) {
    return response
      .status(403)
      .json({ error: "user is not allowed to delete this blog" });
  }

  const blog = await Blog.findByIdAndDelete(id);

  if (!blog) {
    return response.status(404).json({ error: "Blog not found" });
  }

  user.blogs = user.blogs.filter((b) => b.toString() !== id);
  await user.save();

  // delete all comments belong to the blog if there is any
  await Comment.deleteMany({ blog: id });

  response.status(204).end();
});

blogsRouter.put("/:id", async (request, response) => {
  const { title, author, url, likes } = request.body;
  const id = request.params.id;

  const blog = await Blog.findById(id);

  if (!blog) {
    return response.status(404).end();
  }

  // blog.likes = likes
  blog.title = title;
  blog.author = author;
  blog.url = url;
  blog.likes = likes;

  const updatedBlog = await blog.save();
  const populatedBlog = await updatedBlog.populate("user", {
    username: 1,
    name: 1,
    id: 1,
  });
  response.json(populatedBlog);
});

module.exports = blogsRouter;
