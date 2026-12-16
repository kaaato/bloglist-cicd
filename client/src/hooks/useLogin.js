import { useMutation, useQueryClient } from "@tanstack/react-query";
import loginService from "../services/login";
import { useNavigate } from "react-router-dom";
import useNotification from "./useNotification";
import { setUserLocalStorage, setToken } from "../services/persistentUser";

const useLogin = () => {
  const queryClient = useQueryClient();
  const navigation = useNavigate();
  const { showMessage } = useNotification();

  const createMutation = useMutation({
    mutationFn: loginService.login,
    onSuccess: (user) => {
      setUserLocalStorage(user);
      // setUser(user)
      setToken(user.token);
      queryClient.setQueryData(["currentUser"], {
        token: user.token,
        username: user.username,
        name: user.name,
      });
      navigation("/");
    },
    onError: (error) => {
      showMessage(error.message, true);
    },
  });

  return {
    login: (credentials) => createMutation.mutate(credentials),
  };
};

export default useLogin;

// https://chatgpt.com/s/t_6a9e976b2f98819194745eb0a73399b3
