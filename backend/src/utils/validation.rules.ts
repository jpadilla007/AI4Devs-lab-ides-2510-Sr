import { body, ValidationChain } from 'express-validator';

export const candidateValidationRules = (): ValidationChain[] => {
  return [
    body('firstName')
      .trim()
      .notEmpty()
      .withMessage('El nombre es requerido')
      .isLength({ min: 2, max: 50 })
      .withMessage('El nombre debe tener entre 2 y 50 caracteres')
      .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
      .withMessage('El nombre solo puede contener letras'),
    
    body('lastName')
      .trim()
      .notEmpty()
      .withMessage('El apellido es requerido')
      .isLength({ min: 2, max: 50 })
      .withMessage('El apellido debe tener entre 2 y 50 caracteres')
      .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
      .withMessage('El apellido solo puede contener letras'),
    
    body('email')
      .trim()
      .notEmpty()
      .withMessage('El correo electrónico es requerido')
      .isEmail()
      .withMessage('El correo electrónico debe tener un formato válido')
      .normalizeEmail(),
    
    body('phone')
      .optional()
      .trim()
      .matches(/^[\d\s\-\+\(\)]+$/)
      .withMessage('El teléfono tiene un formato inválido'),
    
    body('address')
      .optional()
      .trim()
      .isLength({ max: 200 })
      .withMessage('La dirección no puede exceder 200 caracteres'),
  ];
};

export const educationValidationRules = (): ValidationChain[] => {
  return [
    // educations comes as JSON string from FormData, validation happens after parsing in controller
    body('educations')
      .optional()
      .custom((value) => {
        if (typeof value === 'string') {
          try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed);
          } catch {
            return false;
          }
        }
        return Array.isArray(value);
      })
      .withMessage('educations debe ser un array válido'),
  ];
};

export const workExperienceValidationRules = (): ValidationChain[] => {
  return [
    // workExperiences comes as JSON string from FormData, validation happens after parsing in controller
    body('workExperiences')
      .optional()
      .custom((value) => {
        if (typeof value === 'string') {
          try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed);
          } catch {
            return false;
          }
        }
        return Array.isArray(value);
      })
      .withMessage('workExperiences debe ser un array válido'),
  ];
};

