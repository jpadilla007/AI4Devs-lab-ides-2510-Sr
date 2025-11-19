import React, { useEffect, useState } from 'react';
import AutocompleteInput from './AutocompleteInput';
import {
  WorkExperienceFormData,
  Company,
  Position,
} from '../types/candidate.types';
import { getCompanies, getPositions } from '../services/lookup.service';
import './WorkExperienceForm.css';

interface WorkExperienceFormProps {
  workExperiences: WorkExperienceFormData[];
  onChange: (workExperiences: WorkExperienceFormData[]) => void;
}

const WorkExperienceForm: React.FC<WorkExperienceFormProps> = ({
  workExperiences,
  onChange,
}) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [localWorkExperiences, setLocalWorkExperiences] = useState<WorkExperienceFormData[]>(workExperiences);

  useEffect(() => {
    // Load lookup data
    const loadData = async () => {
      try {
        const [compData, posData] = await Promise.all([
          getCompanies(),
          getPositions(),
        ]);
        setCompanies(compData);
        setPositions(posData);
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Error loading lookup data:', error);
        }
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    setLocalWorkExperiences(workExperiences);
  }, [workExperiences]);

  const handleChange = (newWorkExperiences: WorkExperienceFormData[]) => {
    setLocalWorkExperiences(newWorkExperiences);
    onChange(newWorkExperiences);
  };

  const addWorkExperience = () => {
    handleChange([
      ...localWorkExperiences,
      {
        companyName: '',
        positionName: '',
        startDate: '',
        endDate: '',
        description: '',
        responsibilities: '',
      },
    ]);
  };

  const removeWorkExperience = (index: number) => {
    handleChange(localWorkExperiences.filter((_, i) => i !== index));
  };

  const updateWorkExperience = (index: number, field: keyof WorkExperienceFormData, value: any) => {
    const updated = [...localWorkExperiences];
    updated[index] = { ...updated[index], [field]: value };
    handleChange(updated);
  };

  return (
    <div className="work-experience-form">
      <div className="section-header">
        <h3>Experiencia Laboral</h3>
        <button type="button" onClick={addWorkExperience} className="add-button">
          + Añadir Experiencia
        </button>
      </div>

      {localWorkExperiences.map((work, index) => (
        <div key={index} className="work-experience-item">
          <div className="item-header">
            <h4>Experiencia {index + 1}</h4>
            {localWorkExperiences.length > 1 && (
              <button
                type="button"
                onClick={() => removeWorkExperience(index)}
                className="remove-button"
                aria-label={`Eliminar experiencia ${index + 1}`}
              >
                Eliminar
              </button>
            )}
          </div>

          <div className="form-row">
            <AutocompleteInput<Company>
              value={work.companyName || ''}
              onChange={(value) => updateWorkExperience(index, 'companyName', value)}
              onSelect={(item) => {
                updateWorkExperience(index, 'companyId', item?.id);
                updateWorkExperience(index, 'companyName', item?.name || '');
              }}
              options={companies}
              getLabel={(item) => item.name}
              placeholder="Buscar empresa..."
              label="Empresa"
            />
          </div>

          <div className="form-row">
            <AutocompleteInput<Position>
              value={work.positionName || ''}
              onChange={(value) => updateWorkExperience(index, 'positionName', value)}
              onSelect={(item) => {
                updateWorkExperience(index, 'positionId', item?.id);
                updateWorkExperience(index, 'positionName', item?.name || '');
              }}
              options={positions}
              getLabel={(item) => item.name}
              placeholder="Buscar posición..."
              label="Posición"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`work-start-${index}`}>Fecha de Inicio</label>
              <input
                id={`work-start-${index}`}
                type="date"
                value={work.startDate || ''}
                onChange={(e) => updateWorkExperience(index, 'startDate', e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor={`work-end-${index}`}>Fecha de Fin</label>
              <input
                id={`work-end-${index}`}
                type="date"
                value={work.endDate || ''}
                onChange={(e) => updateWorkExperience(index, 'endDate', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`work-desc-${index}`}>Descripción</label>
              <textarea
                id={`work-desc-${index}`}
                value={work.description || ''}
                onChange={(e) => updateWorkExperience(index, 'description', e.target.value)}
                rows={3}
                className="form-textarea"
                maxLength={1000}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor={`work-resp-${index}`}>Responsabilidades</label>
              <textarea
                id={`work-resp-${index}`}
                value={work.responsibilities || ''}
                onChange={(e) => updateWorkExperience(index, 'responsibilities', e.target.value)}
                rows={4}
                className="form-textarea"
                maxLength={2000}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkExperienceForm;

