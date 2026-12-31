import styles from "./Place.module.css";

interface PlaceProps {
  place: string;
  setPlace: React.Dispatch<React.SetStateAction<string>>;
}

export const Place = ({ place, setPlace }: PlaceProps) => {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="place">
        محل قرار
      </label>

      <select
        className={styles.select}
        id="place"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      >
        <option value="">مکان موردنظر را انتخاب کنید</option>
        <option value="cafe">کافه</option>
        <option value="restaurant">رستوران</option>
        <option value="park">پارک</option>
        <option value="other">سایر</option>
      </select>
    </div>
  );
};
