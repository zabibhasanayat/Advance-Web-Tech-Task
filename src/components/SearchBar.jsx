import { useStudents } from "../context/StudentContext";
import styles from "./SearchBar.module.css";

function SearchBar() {
  const { query, setQuery } = useStudents();
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>⌕</span>
      <input className={styles.input} type="search" placeholder="Search by name or major..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {query && <button className={styles.clear} onClick={() => setQuery("")}>✕</button>}
    </div>
  );
}

export default SearchBar;