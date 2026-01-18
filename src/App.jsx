import { useState } from 'react'
import './App.css'
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import Navbar from './components/Navbar'
import Menu from './pages/Menu';
import Orders from './pages/Orders';
import Tables from './pages/Tables';
import Reports from './pages/Reports';
import History from './pages/History';
import Reservations from './pages/Reservations'
import { BrowserRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import ikigai from './assets/images/ikigai.jpg'
import profile from './assets/images/profile.png'
import Dashboard from './pages/Dashboard';

function AppContent() {
  const [openNav, setOpenNav] = useState(false);
  const location = useLocation();
  
  const isAuthPage = location.pathname === '/' || location.pathname === '/signup';

  return (
    <>
      {!isAuthPage && (
        <header>
          <div className="header-left">
            <GiHamburgerMenu className='menu-btn' onClick={() => setOpenNav(!openNav)}/>
            <img src={ikigai} alt="logo" className='logo' />
            <h1>Ikigai</h1>
          </div>

          <div className="header-right">
            <img src={profile} alt="profile" className='profile'/>
            <div className="container">
              <p className='staff-name'>Aga O. Abarquez</p>
              <p className='position'>Cashier</p>
            </div>
          </div>
        </header>
      )}
      
      {isAuthPage ? (
        <Routes>
          <Route path='/signup' element={<SignUpPage/>}/>
          <Route path='/' element={<LoginPage/>} />
        </Routes>
      ) : (
        <div className="app-layout">
          <Navbar show={openNav} />
          <div className={`main ${openNav ? 'shifted' : ''}`}>
            <Routes>
              <Route path='/menu' element={<Menu/>} />
              <Route path='/orders' element={<Orders/>} />
              <Route path='/tables' element={<Tables/>}/>
              <Route path='/reservations' element={<Reservations/>}/>
              <Route path='/dashboard' element={<Dashboard/>}/>
              <Route path='/reports' element={<Reports/>}/>
              <Route path='/history' element={<History/>}/>
            </Routes>
          </div>
        </div>
      )}
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App