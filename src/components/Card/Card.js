import styles from './Card.module.css';

const Card = (props) => (
  <div className={styles.Card}>
    <h3>{props.title}</h3>
    <div className={styles.muted}>{props.children}</div>
  </div>
);

export default Card;
