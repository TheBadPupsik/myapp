import styles from './Myfooter.module.css';

const Myfooter = () => (
  <div className={styles.Myfooter}>
    <footer>
      © {new Date().getFullYear()} MyApp — учебный макет
    </footer>
  </div>
);

export default Myfooter;
