import { useState } from "react";
import { NavBar } from "../components/NavBar";
import { FormInput } from "../components/FormInput";
import { MessageInput } from "../components/MessageInput";
import { Place } from "../components/Place";
import { DateType } from "../components/DateType";
import { DateObject } from "react-multi-date-picker";
import { Calendar } from "../components/Calender";
import styles from "./Home.module.css";

export const Home = () => {
  const [fullName, setFullName] = useState("");
  const [date, setDate] = useState<DateObject | null>(null);
  const [message, setMessage] = useState("");
  const [dateType, setDateType] = useState("");
  const [place, setPlace] = useState("");

  return (
    <div className={styles.page}>
      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2 className={styles.title}>برنامه‌ریزی یک قرار جدید</h2>
          <p className={styles.subtitle}>
            جزئیات قرارت رو وارد کن و برای روزت برنامه بساز.
          </p>
        </div>

        <form className={styles.form}>
          <NavBar />
          <FormInput fullName={fullName} setFullName={setFullName} />
          <Calendar date={date} setDate={setDate} />
          <MessageInput message={message} setMessage={setMessage} />
          <Place place={place} setPlace={setPlace} />
          <DateType dateType={dateType} setDateType={setDateType} />

          <button className={styles.submitButton} type="submit">
            ثبت قرار
          </button>
        </form>
      </div>
    </div>
  );
};
