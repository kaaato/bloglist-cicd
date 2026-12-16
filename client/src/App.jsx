import { Routes, Route, Link } from "react-router-dom";
import useBlogs from "./hooks/useBlogs";
import useCurrentUser from "./hooks/useCurrentUser";
import useLogout from "./hooks/useLogout";

import { ErrorBoundary } from "react-error-boundary";
import Fallback from "./components/Fallback";

import Blog from "./components/Blog";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import Notification from "./components/Notification";
import UserList from "./components/UserList";
import User from "./components/User";

const App = () => {
  const { isPending, isError } = useBlogs();
  const { currentUser } = useCurrentUser();
  // console.log(currentUser)
  const { logout } = useLogout();

  const padding = {
    padding: 5,
  };

  if (isPending) {
    return <div>loading data...</div>;
  }

  if (isError) {
    return <div>Service not available due to problems in server</div>;
  }

  return (
    <div>
      <div>
        <Link style={padding} to="/">
          blogs
        </Link>
        <Link style={padding} to="/users">
          users
        </Link>
        <Link style={padding} to="/create">
          new blog
        </Link>
        {currentUser ? (
          <button onClick={logout}>logout</button>
        ) : (
          <Link style={padding} to="/login">
            login
          </Link>
        )}
      </div>

      <Notification />

      <ErrorBoundary
        FallbackComponent={Fallback}
        onError={(error, info) => {
          console.error(error, info);
        }}
      >
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/create" element={<BlogForm />} />
          <Route path="/*" element={<h2>404 - Page not found</h2>} />
        </Routes>
      </ErrorBoundary>
    </div>
  );
};

export default App;
