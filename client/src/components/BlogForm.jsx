import useBlogs from "../hooks/useBlogs";
import useCurrentUser from "../hooks/useCurrentUser";
import useField from "../hooks/useField";

const BlogForm = () => {
  const { reset: resetTitle, ...title } = useField("title");
  const { reset: resetAuthor, ...author } = useField("author");
  const { reset: resetUrl, ...url } = useField("url", "url");
  const { createBlog } = useBlogs();
  const { currentUser } = useCurrentUser();

  if (!currentUser) {
    return <h2>need to log in first</h2>;
  }

  const handleCreate = (event) => {
    event.preventDefault();
    createBlog({ title: title.value, author: author.value, url: url.value });
    resetTitle();
    resetAuthor();
    resetUrl();
  };

  return (
    <div>
      <h2>Create new</h2>
      <div style={{ marginBlock: "1rem" }}>{currentUser.name} logged in</div>

      <form onSubmit={handleCreate}>
        <div>
          <label>
            title:
            <input {...title} />
          </label>
        </div>
        <div>
          <label>
            author:
            <input {...author} />
          </label>
        </div>
        <div>
          <label>
            url:
            <input {...url} />
          </label>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  );
};

export default BlogForm;
