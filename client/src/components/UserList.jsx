import { Link } from "react-router-dom";
import useUsers from "../hooks/useUsers";

const UserList = () => {
  const { isPending, isError, users } = useUsers();

  const margin = {
    marginInline: "10px",
  };

  if (isPending) {
    return <div>loading data...</div>;
  }

  if (isError) {
    return <div>Service not available due to problems in server</div>;
  }

  return (
    <div>
      <h2>Users</h2>
      <div style={margin}>
        <span style={margin}>Name</span>
        <span style={margin}>Username</span>
        <span style={margin}>Blogs created</span>
      </div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`} style={margin}>
              {user.name}
            </Link>
            <span style={margin}>{user.username}</span>
            <span style={margin}>{user.blogs.length.toString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
