import styles from './Mynav.module.css';

function NavItem(props) {
  const style = { marginRight: '12px' }
  return <a href={props.item.href} style={style}>
    {props.item.label}
  </a>
}

export function MyNavigation(props) {
  return <nav>
    <strong>Навигация: </strong>
    {props.navItems.map(mynav => <NavItem item={mynav} />)}
  </nav>
}

// const Mynav = () => (
//   <div className={styles.Mynav}>
//     <nav>
//       <strong>Навигация: </strong>
//       {items.map((item, i) => (
//         <a key={i} href={item.href} style={{ marginRight: 12 }}>
//           {item.label}
//         </a>
//       ))}
//     </nav>  </div>
// );

// export default Mynav;
