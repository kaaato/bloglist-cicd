import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import blogCommentService from "../services/blogComments";
import useNotification from "./useNotification";

const useBlogComments = (blogId) => {
  const queryClient = useQueryClient();
  const { showMessage } = useNotification();

  const {
    isPending,
    isError,
    data: blogComments,
  } = useQuery({
    queryKey: ["blogComments", blogId],
    queryFn: () => blogCommentService.getAll(blogId),
    retry: 1,
  });

  const createMutation = useMutation({
    mutationFn: (commentObj) => blogCommentService.create(blogId, commentObj),
    onSuccess: (/* newBlogComment */) => {
      queryClient.invalidateQueries({ queryKey: ["blogComments", blogId] });
    },
    onError: (error) => {
      showMessage(error.message, true);
      console.log(error.code);
    },
  });

  const removeMutation = useMutation({
    mutationFn: (commentId) => blogCommentService.remove(blogId, commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogComments", blogId] });
      showMessage(`comment deleted`);
    },
    onError: (error) => {
      showMessage(error.message, true);
      console.log(error.code);
    },
  });

  return {
    isPending,
    isError,
    blogComments,
    createBlogComment: (commentObj) => createMutation.mutate(commentObj),
    deleteBlogComment: (commentObj) => removeMutation.mutate(commentObj.id),
  };
};

export default useBlogComments;
