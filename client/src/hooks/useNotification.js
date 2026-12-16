import { useContext } from "react";
import NotificationsContext from "../contexts/NotificationsContext";

const useNotification = () => useContext(NotificationsContext);

export default useNotification;
