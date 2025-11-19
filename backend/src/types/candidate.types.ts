export interface CreateCandidateDto {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  educations?: CreateEducationDto[];
  workExperiences?: CreateWorkExperienceDto[];
}

export interface CreateEducationDto {
  institutionId?: number;
  institutionName?: string;
  degreeId?: number;
  degreeName?: string;
  fieldId?: number;
  fieldName?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface CreateWorkExperienceDto {
  companyId?: number;
  companyName?: string;
  positionId?: number;
  positionName?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  responsibilities?: string;
}

export interface CandidateResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

