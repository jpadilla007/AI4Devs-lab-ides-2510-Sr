import React, { useRef, useState } from 'react';
import { isValidFileType, isValidFileSize } from '../utils/validation';
import './FileUpload.css';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  error?: string;
  required?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, error, required = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError('');

    if (!file) {
      setSelectedFile(null);
      onFileSelect(null);
      return;
    }

    // Validate file type
    if (!isValidFileType(file)) {
      setFileError('Solo se permiten archivos PDF, DOC o DOCX');
      setSelectedFile(null);
      onFileSelect(null);
      return;
    }

    // Validate file size (10MB max)
    if (!isValidFileSize(file, 10)) {
      setFileError('El archivo no puede exceder 10MB');
      setSelectedFile(null);
      onFileSelect(null);
      return;
    }

    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileError('');
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="file-upload">
      <label htmlFor="cv-upload" className="file-upload-label">
        CV (PDF, DOC, DOCX) {required && <span className="required">*</span>}
      </label>
      <div className="file-upload-container">
        <input
          ref={fileInputRef}
          id="cv-upload"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
          className="file-input"
          aria-describedby={error || fileError ? 'file-error' : undefined}
          aria-invalid={!!(error || fileError)}
        />
        {selectedFile && (
          <div className="file-info">
            <span className="file-name">{selectedFile.name}</span>
            <span className="file-size">({formatFileSize(selectedFile.size)})</span>
            <button
              type="button"
              onClick={handleRemoveFile}
              className="remove-file-btn"
              aria-label="Eliminar archivo"
            >
              ×
            </button>
          </div>
        )}
      </div>
      {(error || fileError) && (
        <span id="file-error" className="error-message" role="alert">
          {error || fileError}
        </span>
      )}
    </div>
  );
};

export default FileUpload;

