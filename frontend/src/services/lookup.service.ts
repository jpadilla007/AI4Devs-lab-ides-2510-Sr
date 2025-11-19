import api from './api.config';
import {
  Institution,
  Degree,
  FieldOfStudy,
  Company,
  Position,
  Country,
  City,
} from '../types/candidate.types';

export const getInstitutions = async (search?: string): Promise<Institution[]> => {
  const params = search ? { search } : {};
  const response = await api.get<Institution[]>('/api/lookup/institutions', { params });
  return response.data;
};

export const getDegrees = async (): Promise<Degree[]> => {
  const response = await api.get<Degree[]>('/api/lookup/degrees');
  return response.data;
};

export const getFieldsOfStudy = async (): Promise<FieldOfStudy[]> => {
  const response = await api.get<FieldOfStudy[]>('/api/lookup/fields-of-study');
  return response.data;
};

export const getCompanies = async (search?: string): Promise<Company[]> => {
  const params = search ? { search } : {};
  const response = await api.get<Company[]>('/api/lookup/companies', { params });
  return response.data;
};

export const getPositions = async (search?: string): Promise<Position[]> => {
  const params = search ? { search } : {};
  const response = await api.get<Position[]>('/api/lookup/positions', { params });
  return response.data;
};

export const getCountries = async (): Promise<Country[]> => {
  const response = await api.get<Country[]>('/api/lookup/countries');
  return response.data;
};

export const getCities = async (countryId?: number): Promise<City[]> => {
  const params = countryId ? { countryId } : {};
  const response = await api.get<City[]>('/api/lookup/cities', { params });
  return response.data;
};

