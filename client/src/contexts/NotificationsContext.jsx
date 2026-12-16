import { createContext, useState } from "react";

const NotificationsContext = createContext();

export default NotificationsContext;

export const NotificationsContextProvider = ({ children }) => {
  const [notification, setNotification] = useState({ message: null });

  const showMessage = (message, isError = false) => {
    setNotification({ message, isError });
    setTimeout(() => {
      setNotification({ message: null });
    }, 5000);
  };

  return (
    <NotificationsContext.Provider value={{ notification, showMessage }}>
      {children}
    </NotificationsContext.Provider>
  );
};
