import styles from "./DateType.module.css";

interface DateTypeProps {
  dateType: string;
  setDateType: React.Dispatch<React.SetStateAction<string>>;
}

export const DateType = ({ dateType, setDateType }: DateTypeProps) => {
  return (
    <div className={styles.container}>
      <span className={styles.label}>نوع قرار</span>

      <div className={styles.options}>
        <label className={styles.option} htmlFor="workDate">
          <input
            className={styles.radio}
            id="workDate"
            type="radio"
            name="dateType"
            value="workDate"
            checked={dateType === "workDate"}
            onChange={(e) => setDateType(e.target.value)}
          />
          <span className={styles.optionText}>قرار کاری</span>
        </label>

        <label className={styles.option} htmlFor="loveDate">
          <input
            className={styles.radio}
            id="loveDate"
            type="radio"
            name="dateType"
            value="loveDate"
            checked={dateType === "loveDate"}
            onChange={(e) => setDateType(e.target.value)}
          />
          <span className={styles.optionText}>قرار دوستانه</span>
        </label>
      </div>
    </div>
  );
};
