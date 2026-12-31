import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DatePickerModule from "react-multi-date-picker";

import styles from "./Calender.module.css";

// در خروجی کنسول تو، کامپوننت واقعی داخل default قرار داشت.
const DatePicker = (
  DatePickerModule as unknown as {
    default: typeof DatePickerModule;
  }
).default;

interface CalendarProps {
  date: DateObject | null;
  setDate: React.Dispatch<React.SetStateAction<DateObject | null>>;
}

export const Calendar = ({ date, setDate }: CalendarProps) => {
  const handleDateChange = (selectedDate: DateObject | null) => {
    setDate(selectedDate);
  };

  return (
    <div className={styles.container}>
      <label className={styles.label}>تاریخ قرار</label>

      <DatePicker
        value={date}
        onChange={handleDateChange}
        calendar={persian}
        locale={persian_fa}
        format="YYYY/MM/DD"
        placeholder="تاریخ قرار را انتخاب کنید"
        inputClass={styles.input}
      />
    </div>
  );
};
