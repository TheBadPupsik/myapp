import { version } from 'react';
import styles from './Myheader.module.css';

const settings = {
  version: "v1.0",
  subtitle: "Макет страницы на React (JSX)"
};

export default function MyHeader() {
  return (
    <header className={styles.header}>
      <h1 style={{ margin: 0 }}>
        MyApp <span className={styles.badge}>{settings.version}</span>
      </h1>
      <div className={styles.muted}>{settings.subtitle}</div>
    </header>
  );
}

// const Myheader = () => (
//   <div className={styles.Myheader}>

//     <header>
//       <h1 style={{ margin: 0 }}>MyApp <span className="badge">{version}</span></h1>
//       <div className="muted">{subtitle}</div>
//     </header>

//   </div>
// );

// export default Myheader;
