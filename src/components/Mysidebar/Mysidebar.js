import styles from './Mysidebar.module.css';

function MysidebarItem(props) {
  return <li>
    <a href={props.s.href}>{props.s.label}</a>
  </li>
}

export function Mysidebar(props) {
  return <aside className={styles.Mysidebar}>
    <h3>Боковая панель</h3>
    <ul>
      {props.sidebarLinks.map(item => <MysidebarItem s={item}></MysidebarItem>)}
    </ul>
  </aside>
}



// const Mysidebar = () => (
//   <div className={styles.Mysidebar}>
//     <aside className="sidebar">
//       <h3>Боковая панель</h3>
//       <ul>
//         {sections.map((s, i) => (
//           <li key={i}>
//             <a href={s.href}>{s.label}</a>
//           </li>
//         ))}
//       </ul>
//     </aside>
//     );

