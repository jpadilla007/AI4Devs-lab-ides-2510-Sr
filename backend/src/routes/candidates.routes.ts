import { Router } from 'express';
import { createCandidate, getCandidates, downloadDocument } from '../controllers/candidates.controller';
import { candidateValidationRules, educationValidationRules, workExperienceValidationRules } from '../utils/validation.rules';
import { runValidation } from '../middleware/validation.middleware';
import { sanitizeBody } from '../middleware/security.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const router = Router();

// POST /api/candidates - Create new candidate
router.post(
  '/',
  uploadSingle,
  sanitizeBody,
  runValidation([
    ...candidateValidationRules(),
    ...educationValidationRules(),
    ...workExperienceValidationRules(),
  ]),
  createCandidate
);

// GET /api/candidates - Get all candidates with pagination
router.get('/', getCandidates);

// GET /api/candidates/documents/:documentId/download - Download document
router.get('/documents/:documentId/download', downloadDocument);

export default router;

