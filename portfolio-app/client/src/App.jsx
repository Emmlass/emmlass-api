import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <footer className="text-center py-6 text-muted border-t border-slate-800">
          <p>&copy; {new Date().getFullYear()} My Portfolio. Built to Scale.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
