import PropTypes from "prop-types";
import { useStudents } from "../context/StudentContext";
import { useTheme } from "../context/ThemeContext";
import styles from "./DashboardHeader.module.css";

function DashboardHeader({ onAddStudent }) {
  const { theme, toggleTheme } = useTheme();
  const { students, favoriteCount } = useStudents();

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <h1 className={styles.title}>EduTrack</h1>
        <p className={styles.tagline}>Student Dashboard</p>
      </div>
      <nav className={styles.nav}>
        <div className={styles.navStat}>Students: <span>{students.length}</span></div>
        <div className={styles.navStat}>Favorites: <span>{favoriteCount}</span></div>
        <button className="btn btn-accent" onClick={onAddStudent}>+ Add Student</button>
        <button className={styles.themeBtn} onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = { onAddStudent: PropTypes.func.isRequired };
export default DashboardHeader;