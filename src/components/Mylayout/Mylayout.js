import Mymain from '../Mymain/Mymain';
import { Mysidebar } from '../Mysidebar/Mysidebar';
import styles from './Mylayout.module.css';

const sidebarLinks = [
  { label: "Документация", href: "#docs" },
  { label: "Быстрый старт", href: "#start" },
  { label: "О проекте", href: "#about" }
];

const Mylayout = () => (
  <div className={styles.Mylayout}>
    <Mymain></Mymain>
    <Mysidebar sidebarLinks={sidebarLinks}></Mysidebar>
  </div>
);

export default Mylayout;
