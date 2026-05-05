import PropTypes from "prop-types";
import styles from "./CourseTag.module.css";

function CourseTag({ courseName, color }) {
  return (
    <span className={styles.tag} style={{ background: color + "22", color, border: `1px solid ${color}55` }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = { courseName: PropTypes.string.isRequired, color: PropTypes.string.isRequired };
export default CourseTag;