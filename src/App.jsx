import { Routes, Route } from 'react-router-dom';
import NavbarComponent from './components/Navbar';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <>
      <NavbarComponent />
      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;