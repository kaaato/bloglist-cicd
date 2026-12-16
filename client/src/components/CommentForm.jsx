import useCurrentUser from "../hooks/useCurrentUser";
import useField from "../hooks/useField";
import useBlogComments from "../hooks/useBlogComments";

const CommentForm = ({ blogId }) => {
  const { currentUser } = useCurrentUser();
  const { reset: resetComment, ...comment } = useField("comment");
  const { createBlogComment } = useBlogComments(blogId);

  if (!currentUser) return null;

  const handleCreate = (event) => {
    event.preventDefault();
    createBlogComment({
      content: comment.value.trim(),
    });
    resetComment();
  };

  const srOnly = {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: "0",
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: "0",
  };

  return (
    <form onSubmit={handleCreate}>
      <label>
        <span style={srOnly}>comment</span>
        <input {...comment} placeholder="add a comment" />
      </label>
      <button>Add comment</button>
    </form>
  );
};

export default CommentForm;
