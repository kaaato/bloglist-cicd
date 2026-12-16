import { getToken } from "./persistentUser";

const baseUrl = "/api/blogs";

const getAll = async () => {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return await response.json();
};

const create = async (blogObj) => {
  const token = getToken();
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-type": "application/json",
    },
    body: JSON.stringify(blogObj),
  });

  if (!response.ok) {
    const error = await response.json();

    const err = new Error(error.error);
    err.code = error.code;

    throw err;
  }

  return await response.json();
};

const remove = async (id) => {
  const token = getToken();
  const response = await fetch(`${baseUrl}/${id}`, {
    method: "DELETE",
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

  if (response.status === 204) {
    return null;
  }

  return await response.json();
};

const update = async (blogObj) => {
  const token = getToken();
  const response = await fetch(`${baseUrl}/${blogObj.id}`, {
    method: "PUT",
    headers: {
      Authorization: token,
      "Content-type": "application/json",
    },
    body: JSON.stringify(blogObj),
  });

  if (!response.ok) {
    const error = await response.json();

    const err = new Error(error.error);
    err.code = error.code;

    throw err;
  }

  return await response.json();
};

export default { getAll, create, remove, /* setToken, */ update };
