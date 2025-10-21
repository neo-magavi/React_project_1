import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import CardComponent from './component/CardComponent';
import HomePage from './pages/HomePage';
import CardPage from './pages/CardPage';
import TablesPage from './pages/TablesPage';
import PeoplePage from './pages/PeoplePage';
import Desription from './pages/Desription';
import FormsPage from './pages/FormsPage';

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column min-vh-100">
        <header className="text-white py-3" style={{ backgroundColor: 'rgba(0, 157, 5, 1)' }}>
          <div className='container'>
            <div className='row align-items-center'>
              <div className='col-md-6'>
                <img src={logo} className="App-logo" alt="logo" style={{ height: "40px" }} />
                <span>Мое приложение</span>
              </div>
              <div className='col-md-6'>
                <Link to="/" className='text-white text-decoration-none me-3'>Главная страница</Link>
                <Link to="/cards" className='text-white text-decoration-none me-3'>Лягушата</Link>
                <Link to="/tables" className='text-white text-decoration-none me-3'>Таблицы</Link>
                <Link to="/human" className='text-white text-decoration-none me-3'>ПЧеловеки</Link>
                <Link to="/description" className='text-white text-decoration-none me-3'>Описание</Link>
                <Link to="/forms" className='text-white text-decoration-none me-3'>Формы</Link>
              </div>
            </div>
          </div>
        </header>
        <main className='container my-5'>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/cards' element={<CardPage />} />
            <Route path='/tables' element={<TablesPage />} />
            <Route path='/human' element={<PeoplePage />} />
            <Route path='/description' element={<Desription />} />
            <Route path='/forms' element={<FormsPage />} />
          </Routes>
        </main>
        <footer className="py-3 mt-auto" style={{ backgroundColor: 'rgba(130, 255, 218, 1)' }}>
          <div className='conteiner'>
            <div className='row align-items-ctnter'>
              <div className='col'>
                <span>Курсы по frontend</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
