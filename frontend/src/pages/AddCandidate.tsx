import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CandidateForm from '../components/CandidateForm';
import { CreateCandidateFormData } from '../types/candidate.types';
import { createCandidate } from '../services/candidates.service';
import './AddCandidate.css';

const AddCandidate: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: CreateCandidateFormData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await createCandidate(data);
      setSuccess(true);
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err: any) {
      // Only log in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Error creating candidate:', err);
      }
      
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.response?.data?.details) {
        // Validation errors
        const details = err.response.data.details;
        const errorMessages = Array.isArray(details)
          ? details.map((d: any) => d.msg || d.message).join(', ')
          : 'Error de validación';
        setError(errorMessages);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Error al crear el candidato. Por favor, intente nuevamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="add-candidate-page">
      <div className="page-header">
        <h1>Añadir Nuevo Candidato</h1>
        <button
          onClick={() => navigate('/')}
          className="back-button"
          aria-label="Volver al dashboard"
        >
          ← Volver
        </button>
      </div>

      {success && (
        <div className="alert alert-success" role="alert">
          <strong>¡Éxito!</strong> El candidato ha sido añadido exitosamente al sistema.
          Redirigiendo al dashboard...
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      <CandidateForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default AddCandidate;

