import useNotification from "../hooks/useNotification";

const Notification = () => {
  const { message, isError } = useNotification().notification;

  const css = isError ? "message error" : "message success";

  if (!message) {
    return null;
  }

  return <div className={css}>{message}</div>;
};

export default Notification;
