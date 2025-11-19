import { Request, Response, NextFunction } from 'express';

/**
 * Sanitize string input to prevent injection attacks
 */
export const sanitizeString = (input: string): string => {
  if (typeof input !== 'string') return '';
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 1000); // Limit length
};

/**
 * Middleware to sanitize request body strings
 * Note: educations and workExperiences come as JSON strings from FormData
 * and should not be sanitized here - they're parsed and validated in the controller
 */
export const sanitizeBody = (req: Request, res: Response, next: NextFunction) => {
  if (req.body && typeof req.body === 'object') {
    const sanitizeObject = (obj: any): any => {
      if (Array.isArray(obj)) {
        return obj.map(sanitizeObject);
      } else if (obj !== null && typeof obj === 'object') {
        const sanitized: any = {};
        for (const key in obj) {
          // Skip sanitizing JSON string fields that will be parsed later
          if (key === 'educations' || key === 'workExperiences') {
            sanitized[key] = obj[key]; // Keep as-is (JSON string)
          } else if (typeof obj[key] === 'string') {
            sanitized[key] = sanitizeString(obj[key]);
          } else {
            sanitized[key] = sanitizeObject(obj[key]);
          }
        }
        return sanitized;
      }
      return obj;
    };
    req.body = sanitizeObject(req.body);
  }
  next();
};

