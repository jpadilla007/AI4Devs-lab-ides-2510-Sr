import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';
import CandidatesList from './pages/CandidatesList';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/candidates/add" element={<AddCandidate />} />
        <Route path="/candidates" element={<CandidatesList />} />
      </Routes>
    </div>
  );
}

export default App;
