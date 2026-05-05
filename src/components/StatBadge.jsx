import PropTypes from "prop-types";
import styles from "./StatBadge.module.css";

function StatBadge({ label, value }) {
  return (
    <div className={styles.badge}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}

StatBadge.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired };
export default StatBadge;