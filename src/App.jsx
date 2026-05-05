import { useEffect, useState } from "react";
import styles from "./App.module.css";
import AddStudentForm from "./components/AddStudentForm";
import DashboardHeader from "./components/DashboardHeader";
import LoadingSpinner from "./components/LoadingSpinner";
import Notification from "./components/Notification";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import StudentCard from "./components/StudentCard";
import { useStudents } from "./context/StudentContext";

function App() {
  const { students, loading } = useStudents();
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    document.title = `Dashboard — ${students.length} Students`;
  }, [students]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  return (
    <div className={styles.app}>
      <DashboardHeader onAddStudent={() => setShowForm(true)} />
      <div className={styles.controls}>
        <SearchBar />
        <SortControls />
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <main className={styles.grid}>
          {students.length === 0 ? (
            <div className={styles.empty}>
              <span>🎓</span>
              <p>No students found.</p>
            </div>
          ) : (
            students.map((s) => <StudentCard key={s.id} student={s} />)
          )}
        </main>
      )}
      {showForm && (
        <AddStudentForm
          onClose={() => setShowForm(false)}
          onSuccess={() => showNotification("Student registered successfully!")}
        />
      )}
      <Notification message={notification} />
    </div>
  );
}

export default App;