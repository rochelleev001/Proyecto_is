import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import videoFondo from './Pinterest.mp4';

function App() {
  return (
    <>
      {/* Video de fondo - Fuera del flujo normal */}
      <div className="video-background">
        <video autoPlay loop muted playsInline>
          <source src={videoFondo} type="video/mp4" />
        </video>
      </div>

      {/* Contenido principal con scroll */}
      <div className="content-wrapper">
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;