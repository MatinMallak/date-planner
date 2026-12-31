import styles from "./MessageInput.module.css";

interface MessageInputProps {
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
}

export const MessageInput = ({ message, setMessage }: MessageInputProps) => {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="message">
        یادداشت مهم
      </label>

      <textarea
        className={styles.textarea}
        id="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="اگر دوست دارید پیامی بنویسید"
      />
    </div>
  );
};
