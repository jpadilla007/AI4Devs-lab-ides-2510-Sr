import React, { useEffect, useState } from 'react';
import AutocompleteInput from './AutocompleteInput';
import {
  EducationFormData,
  Institution,
  Degree,
  FieldOfStudy,
} from '../types/candidate.types';
import { getInstitutions, getDegrees, getFieldsOfStudy } from '../services/lookup.service';
import './EducationForm.css';

interface EducationFormProps {
  educations: EducationFormData[];
  onChange: (educations: EducationFormData[]) => void;
}

const EducationForm: React.FC<EducationFormProps> = ({ educations, onChange }) => {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [fieldsOfStudy, setFieldsOfStudy] = useState<FieldOfStudy[]>([]);
  const [localEducations, setLocalEducations] = useState<EducationFormData[]>(educations);

  useEffect(() => {
    // Load lookup data
    const loadData = async () => {
      try {
        const [instData, degData, fieldData] = await Promise.all([
          getInstitutions(),
          getDegrees(),
          getFieldsOfStudy(),
        ]);
        setInstitutions(instData);
        setDegrees(degData);
        setFieldsOfStudy(fieldData);
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Error loading lookup data:', error);
        }
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    setLocalEducations(educations);
  }, [educations]);

  const handleChange = (newEducations: EducationFormData[]) => {
    setLocalEducations(newEducations);
    onChange(newEducations);
  };

  const addEducation = () => {
    handleChange([
      ...localEducations,
      {
        institutionName: '',
        degreeName: '',
        fieldName: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ]);
  };

  const removeEducation = (index: number) => {
    handleChange(localEducations.filter((_, i) => i !== index));
  };

  const updateEducation = (index: number, field: keyof EducationFormData, value: any) => {
    const updated = [...localEducations];
    updated[index] = { ...updated[index], [field]: value };
    handleChange(updated);
  };

  return (
    <div className="education-form">
      <div className="section-header">
        <h3>Educación</h3>
        <button type="button" onClick={addEducation} className="add-button">
          + Añadir Educación
        </button>
      </div>

      {localEducations.map((education, index) => (
        <div key={index} className="education-item">
          <div className="item-header">
            <h4>Educación {index + 1}</h4>
            {localEducations.length > 1 && (
              <button
                type="button"
                onClick={() => removeEducation(index)}
                className="remove-button"
                aria-label={`Eliminar educación ${index + 1}`}
              >
                Eliminar
              </button>
            )}
          </div>

          <div className="form-row">
            <AutocompleteInput<Institution>
              value={education.institutionName || ''}
              onChange={(value) => updateEducation(index, 'institutionName', value)}
              onSelect={(item) => {
                updateEducation(index, 'institutionId', item?.id);
                updateEducation(index, 'institutionName', item?.name || '');
              }}
              options={institutions}
              getLabel={(item) => item.name}
              placeholder="Buscar institución..."
              label="Institución"
            />
          </div>

          <div className="form-row">
            <AutocompleteInput<Degree>
              value={education.degreeName || ''}
              onChange={(value) => updateEducation(index, 'degreeName', value)}
              onSelect={(item) => {
                updateEducation(index, 'degreeId', item?.id);
                updateEducation(index, 'degreeName', item?.name || '');
              }}
              options={degrees}
              getLabel={(item) => item.name}
              placeholder="Buscar grado..."
              label="Grado Académico"
            />
          </div>

          <div className="form-row">
            <AutocompleteInput<FieldOfStudy>
              value={education.fieldName || ''}
              onChange={(value) => updateEducation(index, 'fieldName', value)}
              onSelect={(item) => {
                updateEducation(index, 'fieldId', item?.id);
                updateEducation(index, 'fieldName', item?.name || '');
              }}
              options={fieldsOfStudy}
              getLabel={(item) => item.name}
              placeholder="Buscar campo de estudio..."
              label="Campo de Estudio"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`edu-start-${index}`}>Fecha de Inicio</label>
              <input
                id={`edu-start-${index}`}
                type="date"
                value={education.startDate || ''}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor={`edu-end-${index}`}>Fecha de Fin</label>
              <input
                id={`edu-end-${index}`}
                type="date"
                value={education.endDate || ''}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`edu-desc-${index}`}>Descripción</label>
              <textarea
                id={`edu-desc-${index}`}
                value={education.description || ''}
                onChange={(e) => updateEducation(index, 'description', e.target.value)}
                rows={3}
                className="form-textarea"
                maxLength={1000}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EducationForm;

