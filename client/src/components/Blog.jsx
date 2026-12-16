import useBlogs from "../hooks/useBlogs";
import useNotification from "../hooks/useNotification";
import useCurrentUser from "../hooks/useCurrentUser";
import { useParams } from "react-router-dom";

import CommentsLayout from "./CommentsLayout";

const Blog = () => {
  const { blogs, removeBlog, likeBlog } = useBlogs();
  const { showMessage } = useNotification();
  const { currentUser } = useCurrentUser();

  const { id } = useParams();
  const blog = blogs.find((blog) => blog.id === id);

  if (!blog) {
    return null;
  }

  const isUser = currentUser ? currentUser.name === blog.user.name : null;

  const handleDelete = (blog) => {
    const isConfirmed = window.confirm(
      `Remove blog ${blog.title} by ${blog.author}`,
    );
    if (isConfirmed) {
      removeBlog(blog);
      showMessage(`Blog ${blog.title} by ${blog.author} removed`);
    }
  };

  const buttonStyle = {
    backgroundColor: "DodgerBlue ",
    border: "solid, 1px DodgerBlue ",
    borderRadius: "5px",
    marginTop: "10px",
  };

  return (
    <div>
      <h3>{blog.title}</h3>
      <p>by {blog.author}</p>
      <a href="#">{blog.url}</a>
      <p>Added by {blog.user.name}</p>
      <div>
        <span>{blog.likes} likes</span>
        {currentUser && <button onClick={() => likeBlog(blog)}>like</button>}
      </div>
      {isUser && (
        <button onClick={() => handleDelete(blog)} style={buttonStyle}>
          Delete blog
        </button>
      )}
      <CommentsLayout blogId={id} />
    </div>
  );
};
export default Blog;
