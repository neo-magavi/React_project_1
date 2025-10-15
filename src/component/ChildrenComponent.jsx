import logo from '../logo.svg';
import '../App.css';

const ChildrenComponent = ({ name, text }) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>{text}</p>
    </div>
  );
};

export default ChildrenComponent;