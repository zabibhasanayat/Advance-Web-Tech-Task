import PropTypes from "prop-types";
import { useStudents } from "../context/StudentContext";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import styles from "./StudentCard.module.css";

function StudentCard({ student }) {
  const { id, name, avatar, avatarBg, gpa, major, credits, courses } = student;
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFav = favorites[id] || false;

  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.avatar} style={{ background: avatarBg }}>{avatar}</div>
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.studentId}>ID: {id}</p>
        </div>
      </div>
      <p className={styles.major}>{major}</p>
      <div className={styles.stats}>
        <StatBadge label="GPA" value={gpa.toFixed(1)} />
        <StatBadge label="Credits" value={credits} />
      </div>
      <div className={styles.courses}>
        {courses.map((c) => <CourseTag key={c.name} courseName={c.name} color={c.color} />)}
      </div>
      <div className={styles.actions}>
        <button className={`${styles.favBtn} ${isFav ? styles.favActive : ""}`} onClick={() => toggleFavorite(id)}>
          {isFav ? "★ Favorited" : "☆ Favorite"}
        </button>
        <button className={styles.removeBtn} onClick={() => removeStudent(id)}>✕ Remove</button>
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  student: PropTypes.shape({
    id: PropTypes.string.isRequired, name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired, avatarBg: PropTypes.string,
    gpa: PropTypes.number.isRequired, major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired, color: PropTypes.string.isRequired })).isRequired,
  }).isRequired,
};
export default StudentCard;