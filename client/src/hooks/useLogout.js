import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  removeUserLocalStorage,
  removeToken,
} from "../services/persistentUser";

const useLogout = () => {
  const queryClient = useQueryClient();
  const navigation = useNavigate();

  const logout = () => {
    removeUserLocalStorage();
    removeToken();
    queryClient.removeQueries({
      queryKey: ["currentUser"],
    });
    navigation("/");
  };
  return {
    logout,
  };
};

export default useLogout;
