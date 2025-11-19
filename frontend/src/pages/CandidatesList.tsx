import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCandidates, downloadDocument, CandidatesResponse } from '../services/candidates.service';
import { Candidate } from '../types/candidate.types';
import './CandidatesList.css';

const CandidatesList: React.FC = () => {
  const [data, setData] = useState<CandidatesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [openCandidateId, setOpenCandidateId] = useState<number | null>(null);
  const [downloadingDocId, setDownloadingDocId] = useState<number | null>(null);

  useEffect(() => {
    loadCandidates(currentPage);
  }, [currentPage]);

  const loadCandidates = async (page: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await getCandidates(page, 10);
      setData(response);
      // Close any open accordion when loading new page
      setOpenCandidateId(null);
    } catch (err: any) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Error loading candidates:', err);
      }
      setError('Error al cargar los candidatos. Por favor, intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCandidate = (candidateId: number) => {
    // If clicking the same candidate, close it. Otherwise, open the new one
    setOpenCandidateId(openCandidateId === candidateId ? null : candidateId);
  };

  const handleDownloadDocument = async (documentId: number, fileName: string) => {
    try {
      setDownloadingDocId(documentId);
      const blob = await downloadDocument(documentId);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Error downloading document:', err);
      }
      alert('Error al descargar el archivo. Por favor, intente nuevamente.');
    } finally {
      setDownloadingDocId(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && data && newPage <= data.pagination.totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading && !data) {
    return (
      <div className="candidates-list-page">
        <div className="loading">Cargando candidatos...</div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="candidates-list-page">
        <div className="error-message">{error}</div>
        <button onClick={() => loadCandidates(currentPage)} className="retry-button">
          Reintentar
        </button>
      </div>
    );
  }

  const candidates = data?.candidates || [];
  const pagination = data?.pagination;

  return (
    <div className="candidates-list-page">
      <div className="page-header">
        <h1>Lista de Candidatos</h1>
        <Link to="/candidates/add" className="add-button">
          + Añadir Candidato
        </Link>
      </div>

      {candidates.length === 0 ? (
        <div className="empty-state">
          <p>No hay candidatos registrados.</p>
          <Link to="/candidates/add" className="add-button">
            Añadir Primer Candidato
          </Link>
        </div>
      ) : (
        <>
          <div className="candidates-accordion">
            {candidates.map((candidate) => {
              const isOpen = openCandidateId === candidate.id;
              return (
                <div key={candidate.id} className={`accordion-item ${isOpen ? 'open' : ''}`}>
                  <div
                    className="accordion-header"
                    onClick={() => handleToggleCandidate(candidate.id)}
                  >
                    <div className="accordion-title">
                      <h2>
                        {candidate.firstName} {candidate.lastName}
                      </h2>
                      <span className="accordion-email">{candidate.email}</span>
                    </div>
                    <span className="accordion-icon">{isOpen ? '▼' : '▶'}</span>
                  </div>

                  {isOpen && (
                    <div className="accordion-content">
                      <div className="candidate-info">
                        <div className="info-row">
                          <span className="label">ID:</span>
                          <span className="value">{candidate.id}</span>
                        </div>
                        {candidate.phone && (
                          <div className="info-row">
                            <span className="label">Teléfono:</span>
                            <span className="value">{candidate.phone}</span>
                          </div>
                        )}
                        {candidate.address && (
                          <div className="info-row">
                            <span className="label">Dirección:</span>
                            <span className="value">{candidate.address}</span>
                          </div>
                        )}
                        <div className="info-row">
                          <span className="label">Fecha de registro:</span>
                          <span className="value">{formatDate(candidate.createdAt)}</span>
                        </div>
                      </div>

                      {candidate.educations && candidate.educations.length > 0 && (
                        <div className="section">
                          <h3>Educación</h3>
                          {candidate.educations.map((edu, idx) => (
                            <div key={idx} className="education-item">
                              {edu.institution && (
                                <div className="info-row">
                                  <span className="label">Institución:</span>
                                  <span className="value">{edu.institution.name}</span>
                                </div>
                              )}
                              {edu.degree && (
                                <div className="info-row">
                                  <span className="label">Grado:</span>
                                  <span className="value">{edu.degree.name}</span>
                                </div>
                              )}
                              {edu.field && (
                                <div className="info-row">
                                  <span className="label">Campo de estudio:</span>
                                  <span className="value">{edu.field.name}</span>
                                </div>
                              )}
                              {edu.startDate && (
                                <div className="info-row">
                                  <span className="label">Fecha inicio:</span>
                                  <span className="value">{formatDate(edu.startDate)}</span>
                                </div>
                              )}
                              {edu.endDate && (
                                <div className="info-row">
                                  <span className="label">Fecha fin:</span>
                                  <span className="value">{formatDate(edu.endDate)}</span>
                                </div>
                              )}
                              {edu.description && (
                                <div className="info-row">
                                  <span className="label">Descripción:</span>
                                  <span className="value">{edu.description}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {candidate.workExperiences && candidate.workExperiences.length > 0 && (
                        <div className="section">
                          <h3>Experiencia Laboral</h3>
                          {candidate.workExperiences.map((work, idx) => (
                            <div key={idx} className="work-item">
                              {work.company && (
                                <div className="info-row">
                                  <span className="label">Empresa:</span>
                                  <span className="value">{work.company.name}</span>
                                </div>
                              )}
                              {work.position && (
                                <div className="info-row">
                                  <span className="label">Posición:</span>
                                  <span className="value">{work.position.name}</span>
                                </div>
                              )}
                              {work.startDate && (
                                <div className="info-row">
                                  <span className="label">Fecha inicio:</span>
                                  <span className="value">{formatDate(work.startDate)}</span>
                                </div>
                              )}
                              {work.endDate && (
                                <div className="info-row">
                                  <span className="label">Fecha fin:</span>
                                  <span className="value">{formatDate(work.endDate)}</span>
                                </div>
                              )}
                              {work.description && (
                                <div className="info-row">
                                  <span className="label">Descripción:</span>
                                  <span className="value">{work.description}</span>
                                </div>
                              )}
                              {work.responsibilities && (
                                <div className="info-row">
                                  <span className="label">Responsabilidades:</span>
                                  <span className="value">{work.responsibilities}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {candidate.documents && candidate.documents.length > 0 && (
                        <div className="section">
                          <h3>Documentos</h3>
                          {candidate.documents.map((doc) => (
                            <div key={doc.id} className="document-item">
                              <div className="document-info">
                                <div className="info-row">
                                  <span className="label">Archivo:</span>
                                  <span className="value">{doc.fileName}</span>
                                </div>
                                <div className="info-row">
                                  <span className="label">Tamaño:</span>
                                  <span className="value">{formatFileSize(doc.fileSize)}</span>
                                </div>
                                <div className="info-row">
                                  <span className="label">Tipo:</span>
                                  <span className="value">{doc.fileType}</span>
                                </div>
                              </div>
                              <button
                                className="download-button"
                                onClick={() => handleDownloadDocument(doc.id, doc.fileName)}
                                disabled={downloadingDocId === doc.id}
                              >
                                {downloadingDocId === doc.id ? 'Descargando...' : '📥 Descargar'}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={!pagination.hasPreviousPage || loading}
              >
                ← Anterior
              </button>
              <span className="pagination-info">
                Página {pagination.page} de {pagination.totalPages} ({pagination.totalCount} total)
              </span>
              <button
                className="pagination-button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!pagination.hasNextPage || loading}
              >
                Siguiente →
              </button>
            </div>
          )}
        </>
      )}

      <div className="page-footer">
        <Link to="/" className="back-link">
          ← Volver al Dashboard
        </Link>
      </div>
    </div>
  );
};

export default CandidatesList;
