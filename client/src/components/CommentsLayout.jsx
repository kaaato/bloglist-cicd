import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

const CommentsLayout = ({ blogId }) => {
  return (
    <div>
      <h4>comments</h4>
      <CommentForm blogId={blogId} />
      <CommentList blogId={blogId} />
    </div>
  );
};

export default CommentsLayout;
