// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Course from './pages/Course';
import Login from './pages/Login';
import './styles/global.css';
import './styles/navbar.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course/:id" element={<Course />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <footer style={{
          backgroundColor: '#1c1d1f',
          color: 'white',
          padding: '40px 20px',
          textAlign: 'center',
          marginTop: 'auto'
        }}>
          <div style={{maxWidth: '1200px', margin: '0 auto'}}>
            <p>© 2024 Udemy Clone. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;