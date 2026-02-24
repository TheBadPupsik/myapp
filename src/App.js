import logo from './logo.svg';
import './App.css';
import MyHeader from './components/Myheader/Myheader';
import { MyNavigation } from './components/Mynav/Mynav';
import Mymain from './components/Mymain/Mymain';
import Mylayout from './components/Mylayout/Mylayout';
import Myfooter from './components/Myfooter/Myfooter';

const navItems = [
  { label: "Домой", href: "#" },
  { label: "Компоненты", href: "#components" },
  { label: "Контакты", href: "#contacts" }
];

function App() {
  return (
    <div className="App">
      <MyHeader></MyHeader>
      <MyNavigation navItems={navItems}></MyNavigation>
      <Mylayout></Mylayout>
      <Myfooter></Myfooter>

    </div>
  );
}

export default App;
