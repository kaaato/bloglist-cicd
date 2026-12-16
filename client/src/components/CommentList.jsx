import useBlogComments from "../hooks/useBlogComments";
import useCurrentUser from "../hooks/useCurrentUser";

const CommentList = ({ blogId }) => {
  const { isPending, isError, blogComments, deleteBlogComment } =
    useBlogComments(blogId);
  const { currentUser } = useCurrentUser();
  // console.log(currentUser)

  if (isPending) {
    return <div>Loading comments...</div>;
  }

  if (isError) {
    return <div>Failed to load comments: {isError.message}</div>;
  }

  if (!blogComments) {
    return null;
  }

  const renderButton = (user, blogComment) => {
    if (!user || user.username !== blogComment.user.username) {
      return null;
    }

    return <button onClick={() => handleDelete(blogComment)}>delete</button>;
  };

  const handleDelete = (blogComment) => {
    const isConfirmed = window.confirm(
      `Remove the comment: ${blogComment.content}`,
    );

    if (isConfirmed) {
      deleteBlogComment(blogComment);
    }
  };

  return (
    <ul>
      {blogComments.map((comment) => (
        <li key={comment.id}>
          <span>{comment.content}</span>
          {renderButton(currentUser, comment)}
        </li>
      ))}
    </ul>
  );
};

export default CommentList;
