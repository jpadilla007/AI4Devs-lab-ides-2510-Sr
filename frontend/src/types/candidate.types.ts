export interface Education {
  id: number;
  institutionId?: number;
  institution?: Institution;
  degreeId?: number;
  degree?: Degree;
  fieldId?: number;
  field?: FieldOfStudy;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface WorkExperience {
  id: number;
  companyId?: number;
  company?: Company;
  positionId?: number;
  position?: Position;
  startDate?: string;
  endDate?: string;
  description?: string;
  responsibilities?: string;
}

export interface Document {
  id: number;
  fileName: string;
  filePath: string;
  fileType: string;
  fileSize: number;
}

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  educations?: Education[];
  workExperiences?: WorkExperience[];
  documents?: Document[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateCandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  educations: EducationFormData[];
  workExperiences: WorkExperienceFormData[];
  cv?: File;
}

export interface EducationFormData {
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

export interface WorkExperienceFormData {
  companyId?: number;
  companyName?: string;
  positionId?: number;
  positionName?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  responsibilities?: string;
}

export interface Institution {
  id: number;
  name: string;
  country?: string;
  type?: string;
}

export interface Degree {
  id: number;
  name: string;
  level?: string;
}

export interface FieldOfStudy {
  id: number;
  name: string;
  category?: string;
}

export interface Company {
  id: number;
  name: string;
  industry?: string;
  country?: string;
}

export interface Position {
  id: number;
  name: string;
  category?: string;
  department?: string;
}

export interface Country {
  id: number;
  name: string;
  code?: string;
}

export interface City {
  id: number;
  name: string;
  countryId: number;
}

