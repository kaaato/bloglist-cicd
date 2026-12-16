import { getToken } from "./persistentUser";

const baseUrl = "/api/login";

const login = async (credentials) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("invalid username or password");
    }

    throw new Error("Failed to login");
  }

  return await response.json();
};

const getCurrentUser = async () => {
  const token = getToken();

  if (!token) {
    return null;
  }

  const response = await fetch(`${baseUrl}/me`, {
    headers: {
      Authorization: token,
    },
  });

  if (!response.ok) {
    const error = await response.json();

    const err = new Error(error.error);
    err.code = error.code;

    throw err;
  }

  return await response.json();
};

export default { login, getCurrentUser };
