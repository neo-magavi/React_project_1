import logo from '../logo.svg';
import '../App.css';
import ChildrenComponent from './ChildrenComponent';

const FirstComponent = () => {
  return (
    <div>
      <h1>Первый компонент</h1>
      <p>Всем привет! Это мой компонет!</p>
      <img src={logo} className="App-logo" alt="logo" />
      <ChildrenComponent name="Ксения" text="Иван">

      </ChildrenComponent>
    </div>
  )
}
export default FirstComponent;