export const getUserLocalStorage = () => {
  return window.localStorage.getItem("bloglistLoggedInUser");
};

export const setUserLocalStorage = (user) => {
  window.localStorage.setItem("bloglistLoggedInUser", JSON.stringify(user));
};

export const removeUserLocalStorage = () => {
  window.localStorage.removeItem("bloglistLoggedInUser");
};

let token;

export const setToken = (newToken) => {
  token = `Bearer ${newToken}`;
};

export const removeToken = () => {
  token = null;
};

export const getToken = () => {
  if (!token) {
    const user = getUserLocalStorage();

    if (user) {
      const parsedUser = JSON.parse(user);
      token = `Bearer ${parsedUser.token}`;
    }
  }

  return token;
};
