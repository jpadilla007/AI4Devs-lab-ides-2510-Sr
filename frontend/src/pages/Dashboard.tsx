import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleAddCandidate = () => {
    navigate('/candidates/add');
  };

  const handleViewCandidates = () => {
    navigate('/candidates');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1>Dashboard - Sistema de Seguimiento de Talento</h1>
        <p className="dashboard-description">
          Gestiona los candidatos y procesos de selección de manera eficiente.
        </p>
        <div className="dashboard-actions">
          <button
            onClick={handleViewCandidates}
            className="view-candidates-button"
            aria-label="Ver lista de candidatos"
          >
            📋 Ver Candidatos
          </button>
          <button
            onClick={handleAddCandidate}
            className="add-candidate-button"
            aria-label="Añadir nuevo candidato"
          >
            + Añadir Candidato
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

