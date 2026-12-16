import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import blogService from "../services/blogs";
import useNotification from "./useNotification";
import { useNavigate } from "react-router-dom";

const useBlogs = () => {
  const queryClient = useQueryClient();
  const { showMessage } = useNotification();
  const navigation = useNavigate();

  const {
    isPending,
    isError,
    data: blogs,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: blogService.getAll,
    retry: 1,
  });

  const createMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (newBlog) => {
      // console.log(newBlog)
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      showMessage(`A new blog ${newBlog.title} by ${newBlog.author} added`);
      navigation("/");
    },
    onError: (error) => {
      showMessage(error.message, true);
      console.log(error.code);
    },
  });

  const removeMutation = useMutation({
    mutationFn: blogService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      navigation("/");
    },
    onError: (error) => {
      showMessage(error.message, true);
      console.log(error.code);
    },
  });

  const updateMutation = useMutation({
    mutationFn: blogService.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  return {
    blogs,
    isPending,
    isError,
    createBlog: (blogObj) => createMutation.mutate(blogObj),
    removeBlog: (blogObj) => removeMutation.mutate(blogObj.id),
    likeBlog: (blogObj) => {
      const newBlog = { ...blogObj, likes: blogObj.likes + 1 };
      updateMutation.mutate(newBlog);
    },
  };
};

export default useBlogs;
