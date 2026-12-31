import styles from "./NavBar.module.css";

export const NavBar = () => {
  return (
    <header className={styles.navbar}>
      <h1 className={styles.title}>Date-Planner</h1>

      <button className={styles.button} type="button">
        Dates
      </button>
    </header>
  );
};
