import { createContext, useContext, useEffect, useMemo, useState } from "react";
import INITIAL_STUDENTS from "../data/students";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [query, setQuery]       = useState("");
  const [sort, setSort]         = useState("default");
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("favorites") || "{}"));

  // Simulate API fetch
  useEffect(() => {
    const t = setTimeout(() => {
      const saved = localStorage.getItem("students");
      setStudents(saved ? JSON.parse(saved) : INITIAL_STUDENTS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  // Persist students
  useEffect(() => {
    if (!loading) localStorage.setItem("students", JSON.stringify(students));
  }, [students, loading]);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const displayedStudents = useMemo(() => {
    let list = students.filter(
      (s) =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.major.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "gpa")  list = [...list].sort((a, b) => b.gpa - a.gpa);
    return list;
  }, [students, query, sort]);

  const addStudent    = (s) => setStudents((p) => [...p, s]);
  const removeStudent = (id) => setStudents((p) => p.filter((s) => s.id !== id));
  const toggleFavorite = (id) => setFavorites((p) => ({ ...p, [id]: !p[id] }));
  const favoriteCount = Object.values(favorites).filter(Boolean).length;

  return (
    <StudentContext.Provider value={{ students: displayedStudents, allStudents: students, loading, query, setQuery, sort, setSort, favorites, toggleFavorite, favoriteCount, addStudent, removeStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}