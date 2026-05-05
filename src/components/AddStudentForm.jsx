import PropTypes from "prop-types";
import { useState } from "react";
import { useStudents } from "../context/StudentContext";
import styles from "./AddStudentForm.module.css";

const COLORS = ["#e76f51","#2a9d8f","#457b9d","#e9c46a","#6d6875","#e63946"];
const EMPTY  = { name:"", id:"", major:"", gpa:"", courses:"" };

function AddStudentForm({ onClose, onSuccess }) {
  const { addStudent, allStudents } = useStudents();
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const change = (f) => (e) => {
    setForm((p) => ({ ...p, [f]: e.target.value }));
    setErrors((p) => ({ ...p, [f]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.id.trim()) e.id = "Student ID is required.";
    else if (!/^\d+$/.test(form.id)) e.id = "ID must be numeric.";
    else if (allStudents.some((s) => s.id === "S" + form.id)) e.id = "ID already exists.";
    if (!form.major.trim()) e.major = "Major is required.";
    const g = parseFloat(form.gpa);
    if (!form.gpa.trim() || isNaN(g)) e.gpa = "GPA is required.";
    else if (g < 0 || g > 4.0) e.gpa = "GPA must be 0.0 – 4.0.";
    return e;
  };

  const submit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const courses = form.courses.split(",").map((c,i) => ({ name: c.trim(), color: COLORS[i % COLORS.length] })).filter((c) => c.name);
    const initials = form.name.trim().split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0,2);
    addStudent({ id: "S" + form.id, name: form.name.trim(), avatar: initials, avatarBg: COLORS[Math.floor(Math.random()*COLORS.length)], gpa: parseFloat(form.gpa), major: form.major.trim(), credits: 0, courses: courses.length ? courses : [{ name:"TBD", color:"#888" }] });
    setForm(EMPTY);
    onSuccess();
    onClose();
  };

  const FIELDS = [
    { key:"name",    label:"Full Name",               placeholder:"e.g. Jane Smith" },
    { key:"id",      label:"Student ID (numeric)",    placeholder:"e.g. 20001" },
    { key:"major",   label:"Major",                   placeholder:"e.g. Computer Science" },
    { key:"gpa",     label:"GPA (0.0 – 4.0)",         placeholder:"e.g. 3.7" },
    { key:"courses", label:"Courses (comma-separated)",placeholder:"e.g. React, Node.js" },
  ];

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Register Student</h2>
        {FIELDS.map(({ key, label, placeholder }) => (
          <div className={styles.field} key={key}>
            <label className={styles.label}>{label}</label>
            <input className={`${styles.input} ${errors[key] ? styles.inputError : ""}`} value={form[key]} onChange={change(key)} placeholder={placeholder} type={key === "gpa" ? "number" : "text"} />
            {errors[key] && <p className={styles.errorMsg}>{errors[key]}</p>}
          </div>
        ))}
        <div className={styles.actions}>
          <button className="btn btn-accent" onClick={submit}>Add Student</button>
          <button className="btn btn-ghost"  onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

AddStudentForm.propTypes = { onClose: PropTypes.func.isRequired, onSuccess: PropTypes.func.isRequired };
export default AddStudentForm;