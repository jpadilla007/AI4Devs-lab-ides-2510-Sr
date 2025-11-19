import api from './api.config';
import { CreateCandidateFormData, Candidate } from '../types/candidate.types';

export const createCandidate = async (data: CreateCandidateFormData): Promise<Candidate> => {
  const formData = new FormData();

  // Add basic candidate data
  formData.append('firstName', data.firstName.trim());
  formData.append('lastName', data.lastName.trim());
  formData.append('email', data.email.trim().toLowerCase());
  if (data.phone && data.phone.trim()) {
    formData.append('phone', data.phone.trim());
  }
  if (data.address && data.address.trim()) {
    formData.append('address', data.address.trim());
  }

  // Clean and prepare educations array
  const cleanEducations = (data.educations || []).map((edu) => ({
    institutionId: edu.institutionId || undefined,
    institutionName: edu.institutionName?.trim() || undefined,
    degreeId: edu.degreeId || undefined,
    degreeName: edu.degreeName?.trim() || undefined,
    fieldId: edu.fieldId || undefined,
    fieldName: edu.fieldName?.trim() || undefined,
    startDate: edu.startDate || undefined,
    endDate: edu.endDate || undefined,
    description: edu.description?.trim() || undefined,
  })).filter((edu) => 
    // Keep education if it has at least one meaningful field
    edu.institutionName || edu.institutionId || 
    edu.degreeName || edu.degreeId ||
    edu.fieldName || edu.fieldId ||
    edu.startDate || edu.endDate ||
    edu.description
  );

  // Clean and prepare work experiences array
  const cleanWorkExperiences = (data.workExperiences || []).map((work) => ({
    companyId: work.companyId || undefined,
    companyName: work.companyName?.trim() || undefined,
    positionId: work.positionId || undefined,
    positionName: work.positionName?.trim() || undefined,
    startDate: work.startDate || undefined,
    endDate: work.endDate || undefined,
    description: work.description?.trim() || undefined,
    responsibilities: work.responsibilities?.trim() || undefined,
  })).filter((work) =>
    // Keep work experience if it has at least one meaningful field
    work.companyName || work.companyId ||
    work.positionName || work.positionId ||
    work.startDate || work.endDate ||
    work.description || work.responsibilities
  );

  // Add educations as JSON string
  formData.append('educations', JSON.stringify(cleanEducations));

  // Add work experiences as JSON string
  formData.append('workExperiences', JSON.stringify(cleanWorkExperiences));

  // Add CV file if present
  if (data.cv) {
    formData.append('cv', data.cv);
  }

  // Axios will automatically set Content-Type with boundary for FormData
  const response = await api.post<{ message: string; candidate: Candidate }>(
    '/api/candidates',
    formData
  );

  return response.data.candidate;
};

export interface CandidatesResponse {
  candidates: Candidate[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export const getCandidates = async (page: number = 1, pageSize: number = 10): Promise<CandidatesResponse> => {
  const response = await api.get<CandidatesResponse>('/api/candidates', {
    params: { page, pageSize },
  });
  return response.data;
};

export const downloadDocument = async (documentId: number): Promise<Blob> => {
  const response = await api.get(`/api/candidates/documents/${documentId}/download`, {
    responseType: 'blob',
  });
  return response.data;
};

