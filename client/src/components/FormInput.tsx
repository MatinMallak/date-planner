import { type FormEvent } from "react";
import styles from "./FormInput.module.css";

type FormInputProps = {
  fullName: string;
  setFullName: React.Dispatch<React.SetStateAction<string>>;
};

export const FormInput = ({ fullName, setFullName }: FormInputProps) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className={styles.container}>
      <label className={styles.label}>نام و نام خانوادگی</label>

      <input
        className={styles.input}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="نام کامل خود را وارد کنید"
      />
    </div>
  );
};
