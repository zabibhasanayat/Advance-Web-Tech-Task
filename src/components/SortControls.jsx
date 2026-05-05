import { useStudents } from "../context/StudentContext";
import styles from "./SortControls.module.css";

const OPTIONS = [{ value: "default", label: "Default" }, { value: "name", label: "Name A–Z" }, { value: "gpa", label: "GPA ↓" }];

function SortControls() {
  const { sort, setSort } = useStudents();
  return (
    <div className={styles.wrapper}>
      {OPTIONS.map(({ value, label }) => (
        <button key={value} className={`${styles.btn} ${sort === value ? styles.active : ""}`} onClick={() => setSort(value)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;