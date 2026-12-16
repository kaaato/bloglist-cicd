import { useQuery } from "@tanstack/react-query";
import userService from "../services/users";

const useUsers = () => {
  const {
    isPending,
    isError,
    data: users,
  } = useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
  });

  return { isPending, isError, users };
};

export default useUsers;
