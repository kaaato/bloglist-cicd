import { useQuery } from "@tanstack/react-query";
import loginService from "../services/login";

const useCurrentUser = () => {
  const {
    isPending,
    isError,
    data: currentUser,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: loginService.getCurrentUser,
    retry: 1,
  });

  return {
    isPending,
    isError,
    currentUser,
  };
};

export default useCurrentUser;
