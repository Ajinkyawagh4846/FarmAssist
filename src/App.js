import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { initializeDemoData } from './utils/initializeDemoData';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import QueryPage from './pages/QueryPage';
import ResultsPage from './pages/ResultsPage';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  useEffect(() => {
    // Initialize demo data on app start
    initializeDemoData();
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/query" element={<QueryPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
