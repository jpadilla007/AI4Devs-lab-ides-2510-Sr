import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import FileUpload from './FileUpload';
import EducationForm from './EducationForm';
import WorkExperienceForm from './WorkExperienceForm';
import {
  CreateCandidateFormData,
  EducationFormData,
  WorkExperienceFormData,
} from '../types/candidate.types';
import { sanitizeString, isValidEmail } from '../utils/validation';
import './CandidateForm.css';

interface CandidateFormProps {
  onSubmit: (data: CreateCandidateFormData) => Promise<void>;
  isLoading?: boolean;
}

const candidateSchema: yup.ObjectSchema<CreateCandidateFormData> = yup.object({
  firstName: yup
    .string()
    .required('El nombre es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo puede contener letras'),
  lastName: yup
    .string()
    .required('El apellido es requerido')
    .min(2, 'El apellido debe tener al menos 2 caracteres')
    .max(50, 'El apellido no puede exceder 50 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El apellido solo puede contener letras'),
  email: yup
    .string()
    .required('El correo electrónico es requerido')
    .email('El correo electrónico debe tener un formato válido'),
  phone: yup
    .string()
    .notRequired()
    .test('phone-format', 'El teléfono tiene un formato inválido', (value) => {
      if (!value) return true;
      return /^[\d\s\-+()]*$/.test(value);
    }),
  address: yup
    .string()
    .notRequired()
    .max(200, 'La dirección no puede exceder 200 caracteres'),
  educations: yup.array().notRequired(),
  workExperiences: yup.array().notRequired(),
  cv: yup.mixed<File>().notRequired(),
}) as yup.ObjectSchema<CreateCandidateFormData>;

const CandidateForm: React.FC<CandidateFormProps> = ({ onSubmit, isLoading = false }) => {
  const [educations, setEducations] = useState<EducationFormData[]>([]);
  const [workExperiences, setWorkExperiences] = useState<WorkExperienceFormData[]>([]);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCandidateFormData>({
    resolver: yupResolver(candidateSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: undefined,
      address: undefined,
      educations: [],
      workExperiences: [],
    },
  });

  const handleFormSubmit = async (data: CreateCandidateFormData) => {
    // Validate email format
    if (!isValidEmail(data.email)) {
      return;
    }

    // Sanitize inputs
    const sanitizedData: CreateCandidateFormData = {
      ...data,
      firstName: sanitizeString(data.firstName),
      lastName: sanitizeString(data.lastName),
      email: sanitizeString(data.email).toLowerCase(),
      phone: data.phone ? sanitizeString(data.phone) : undefined,
      address: data.address ? sanitizeString(data.address) : undefined,
      educations: educations.map((edu) => ({
        ...edu,
        institutionName: edu.institutionName ? sanitizeString(edu.institutionName) : undefined,
        degreeName: edu.degreeName ? sanitizeString(edu.degreeName) : undefined,
        fieldName: edu.fieldName ? sanitizeString(edu.fieldName) : undefined,
        description: edu.description ? sanitizeString(edu.description) : undefined,
      })),
      workExperiences: workExperiences.map((work) => ({
        ...work,
        companyName: work.companyName ? sanitizeString(work.companyName) : undefined,
        positionName: work.positionName ? sanitizeString(work.positionName) : undefined,
        description: work.description ? sanitizeString(work.description) : undefined,
        responsibilities: work.responsibilities
          ? sanitizeString(work.responsibilities)
          : undefined,
      })),
      cv: cvFile || undefined,
    };

    await onSubmit(sanitizedData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="candidate-form">
      <h2>Información Personal</h2>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">
            Nombre <span className="required">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            {...register('firstName')}
            className={errors.firstName ? 'error' : ''}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
          />
          {errors.firstName && (
            <span id="firstName-error" className="error-message" role="alert">
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">
            Apellido <span className="required">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            {...register('lastName')}
            className={errors.lastName ? 'error' : ''}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
          />
          {errors.lastName && (
            <span id="lastName-error" className="error-message" role="alert">
              {errors.lastName.message}
            </span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">
            Correo Electrónico <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={errors.email ? 'error' : ''}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Teléfono</label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className={errors.phone ? 'error' : ''}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className="error-message" role="alert">
              {errors.phone.message}
            </span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="address">Dirección</label>
          <input
            id="address"
            type="text"
            {...register('address')}
            className={errors.address ? 'error' : ''}
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? 'address-error' : undefined}
          />
          {errors.address && (
            <span id="address-error" className="error-message" role="alert">
              {errors.address.message}
            </span>
          )}
        </div>
      </div>

      <FileUpload
        onFileSelect={(file) => {
          setCvFile(file);
          setFileError('');
        }}
        error={fileError}
      />

      <EducationForm educations={educations} onChange={setEducations} />

      <WorkExperienceForm
        workExperiences={workExperiences}
        onChange={setWorkExperiences}
      />

      <div className="form-actions">
        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading ? 'Guardando...' : 'Guardar Candidato'}
        </button>
      </div>
    </form>
  );
};

export default CandidateForm;

