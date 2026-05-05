import PropTypes from "prop-types";
import styles from "./Notification.module.css";

function Notification({ message }) {
  if (!message) return null;
  return <div className={styles.notif}>✓ {message}</div>;
}

Notification.propTypes = { message: PropTypes.string };
export default Notification;