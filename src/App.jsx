import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import CardComponent from './component/CardComponent';

function App() {
  return (
    <div className="App d-flex flex-column min-vh-100">
      <header className="bg-dark text-white py-3">
        <div className='conteiner'>
          <div className='row align-items-ctnter'>
            <div className='col'>
              <img src={logo} className="App-logo" alt="logo" style={{ height: "40px" }} />
              <span>Мое приложение</span>
            </div>
          </div>
        </div>
      </header>
      <main className='container my-5'>
        <div className='row g-4'>
          <div className='col-md-4'>
            <CardComponent
              title="Лягушечка 1"
              imageUrl="/images/lag1.jpg"
              desctiption="Это самая крутая лягушечка номер 1"
              imageALT="Лягушечка 1" />
          </div>
          <div className='col-md-4'>
            <CardComponent
              title="Лягушечка 2"
              imageUrl="/images/lag2.jpg"
              desctiption="Это самая крутая лягушечка номер 2"
              imageALT="Лягушечка 2" />
          </div>
          <div className='col-md-4'>
            <CardComponent
              title="Лягушечка 3"
              imageUrl="/images/lag3.jpg"
              desctiption="Это самая крутая лягушечка номер 3"
              imageALT="Лягушечка 3" />
          </div>
        </div>
      </main>
      <footer className="bg-primary py-3 mt-auto">
        <div className='conteiner'>
          <div className='row align-items-ctnter'>
            <div className='col'>
              <span>Курсы по frontend 2025</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
