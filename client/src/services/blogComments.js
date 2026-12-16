import { getToken } from "./persistentUser";

const baseUrl = "/api/blogs";

const getAll = async (blogId) => {
  const response = await fetch(`${baseUrl}/${blogId}/comments`);

  if (!response.ok) {
    throw new Error("Failed to fetch comments");
  }

  return await response.json();
};

const create = async (blogId, commentObj) => {
  const token = getToken();

  const response = await fetch(`${baseUrl}/${blogId}/comments`, {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-type": "application/json",
    },
    body: JSON.stringify(commentObj),
  });

  if (!response.ok) {
    const error = await response.json();

    const err = new Error(error.error);
    err.code = error.code;

    throw err;
  }

  return await response.json();
};

const remove = async (blogId, commentId) => {
  const token = getToken();

  const response = await fetch(`${baseUrl}/${blogId}/comments/${commentId}`, {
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

export default {
  getAll,
  create,
  remove,
};
