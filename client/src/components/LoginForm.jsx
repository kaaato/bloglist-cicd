import useLogin from "../hooks/useLogin";
import useField from "../hooks/useField";

const LoginForm = () => {
  const { reset: resetUsername, ...username } = useField("username");
  const { reset: resetPassword, ...password } = useField(
    "password",
    "password",
  );
  const { login } = useLogin();

  const handleLogin = () => {
    event.preventDefault();
    console.log(`username: ${username.value}, password: ${password.value}`);
    login({ username: username.value, password: password.value });
    resetUsername();
    resetPassword();
  };

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={() => handleLogin()}>
        <div>
          <label>
            username
            <input {...username} />
          </label>
        </div>
        <div>
          <label>
            password
            <input {...password} />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  );
};

export default LoginForm;
