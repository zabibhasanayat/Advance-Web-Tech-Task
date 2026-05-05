import styles from "./LoadingSpinner.module.css";

function LoadingSpinner() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} />
      <p>Loading students...</p>
    </div>
  );
}

export default LoadingSpinner;