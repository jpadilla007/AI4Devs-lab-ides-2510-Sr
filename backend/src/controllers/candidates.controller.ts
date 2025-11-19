import { Request, Response } from 'express';
import prisma from '../index';
import { CreateCandidateDto } from '../types/candidate.types';
import path from 'path';
import fs from 'fs';

export const createCandidate = async (req: Request, res: Response) => {
  try {
    // Parse JSON strings from FormData
    let educations = [];
    let workExperiences = [];
    
    if (req.body.educations) {
      try {
        educations = typeof req.body.educations === 'string' 
          ? JSON.parse(req.body.educations) 
          : req.body.educations;
      } catch (e) {
        educations = [];
      }
    }
    
    if (req.body.workExperiences) {
      try {
        workExperiences = typeof req.body.workExperiences === 'string'
          ? JSON.parse(req.body.workExperiences)
          : req.body.workExperiences;
      } catch (e) {
        workExperiences = [];
      }
    }

    const candidateData: CreateCandidateDto = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      educations: educations,
      workExperiences: workExperiences,
    };
    
    const file = req.file;

    // Validate required fields
    if (!candidateData.firstName || !candidateData.lastName || !candidateData.email) {
      return res.status(400).json({
        error: 'Campos requeridos faltantes: firstName, lastName, email',
      });
    }

    // Check if email already exists
    const existingCandidate = await prisma.candidate.findUnique({
      where: { email: candidateData.email },
    });

    if (existingCandidate) {
      // If file was uploaded, delete it since we're not saving the candidate
      if (file) {
        try {
          fs.unlinkSync(file.path);
        } catch (err) {
          console.error('Error deleting file:', err);
        }
      }
      return res.status(409).json({
        error: 'Ya existe un candidato con este correo electrónico',
      });
    }

    // Create candidate with related data in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create candidate
      const candidate = await tx.candidate.create({
        data: {
          firstName: candidateData.firstName,
          lastName: candidateData.lastName,
          email: candidateData.email,
          phone: candidateData.phone,
          address: candidateData.address,
        },
      });

      // Create educations if provided
      if (candidateData.educations && candidateData.educations.length > 0) {
        for (const edu of candidateData.educations) {
          // Handle institution (create if doesn't exist, or use existing)
          let institutionId = edu.institutionId;
          if (!institutionId && edu.institutionName) {
            let institution = await tx.institution.findFirst({
              where: { name: edu.institutionName },
            });
            if (!institution) {
              institution = await tx.institution.create({
                data: {
                  name: edu.institutionName,
                  country: undefined,
                  type: undefined,
                },
              });
            }
            institutionId = institution.id;
          }

          // Handle degree
          let degreeId = edu.degreeId;
          if (!degreeId && edu.degreeName) {
            let degree = await tx.degree.findFirst({
              where: { name: edu.degreeName },
            });
            if (!degree) {
              degree = await tx.degree.create({
                data: {
                  name: edu.degreeName,
                  level: undefined,
                },
              });
            }
            degreeId = degree.id;
          }

          // Handle field of study
          let fieldId = edu.fieldId;
          if (!fieldId && edu.fieldName) {
            let field = await tx.fieldOfStudy.findFirst({
              where: { name: edu.fieldName },
            });
            if (!field) {
              field = await tx.fieldOfStudy.create({
                data: {
                  name: edu.fieldName,
                  category: undefined,
                },
              });
            }
            fieldId = field.id;
          }

          await tx.education.create({
            data: {
              candidateId: candidate.id,
              institutionId: institutionId || undefined,
              degreeId: degreeId || undefined,
              fieldId: fieldId || undefined,
              startDate: edu.startDate ? new Date(edu.startDate) : undefined,
              endDate: edu.endDate ? new Date(edu.endDate) : undefined,
              description: edu.description,
            },
          });
        }
      }

      // Create work experiences if provided
      if (candidateData.workExperiences && candidateData.workExperiences.length > 0) {
        for (const work of candidateData.workExperiences) {
          // Handle company
          let companyId = work.companyId;
          if (!companyId && work.companyName) {
            let company = await tx.company.findFirst({
              where: { name: work.companyName },
            });
            if (!company) {
              company = await tx.company.create({
                data: {
                  name: work.companyName,
                  industry: undefined,
                  country: undefined,
                },
              });
            }
            companyId = company.id;
          }

          // Handle position
          let positionId = work.positionId;
          if (!positionId && work.positionName) {
            let position = await tx.position.findFirst({
              where: { name: work.positionName },
            });
            if (!position) {
              position = await tx.position.create({
                data: {
                  name: work.positionName,
                  category: undefined,
                  department: undefined,
                },
              });
            }
            positionId = position.id;
          }

          await tx.workExperience.create({
            data: {
              candidateId: candidate.id,
              companyId: companyId || undefined,
              positionId: positionId || undefined,
              startDate: work.startDate ? new Date(work.startDate) : undefined,
              endDate: work.endDate ? new Date(work.endDate) : undefined,
              description: work.description,
              responsibilities: work.responsibilities,
            },
          });
        }
      }

      // Create document if file was uploaded
      if (file) {
        await tx.document.create({
          data: {
            candidateId: candidate.id,
            fileName: file.originalname,
            filePath: file.path,
            fileType: file.mimetype,
            fileSize: file.size,
          },
        });
      }

      return candidate;
    });

    // Return success response
    res.status(201).json({
      message: 'Candidato creado exitosamente',
      candidate: {
        id: result.id,
        firstName: result.firstName,
        lastName: result.lastName,
        email: result.email,
      },
    });
  } catch (error: any) {
    console.error('Error creating candidate:', error);

    // If file was uploaded, try to delete it on error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error('Error deleting file on error:', err);
      }
    }

    // Handle Prisma errors
    if (error.code === 'P2002') {
      return res.status(409).json({
        error: 'Ya existe un candidato con este correo electrónico',
      });
    }

    res.status(500).json({
      error: 'Error al crear el candidato',
      message: process.env.NODE_ENV !== 'production' ? error.message : undefined,
    });
  }
};

export const getCandidates = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const skip = (page - 1) * pageSize;

    // Get total count for pagination
    const totalCount = await prisma.candidate.count();

    // Get candidates with pagination
    const candidates = await prisma.candidate.findMany({
      skip,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      include: {
        educations: {
          include: {
            institution: true,
            degree: true,
            field: true,
          },
        },
        workExperiences: {
          include: {
            company: true,
            position: true,
          },
        },
        documents: true,
      },
    });

    const totalPages = Math.ceil(totalCount / pageSize);

    res.json({
      candidates,
      pagination: {
        page,
        pageSize,
        totalCount,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error: any) {
    console.error('Error fetching candidates:', error);
    res.status(500).json({
      error: 'Error al obtener los candidatos',
    });
  }
};

export const downloadDocument = async (req: Request, res: Response) => {
  try {
    const { documentId } = req.params;

    // Get document from database
    const document = await prisma.document.findUnique({
      where: { id: parseInt(documentId) },
    });

    if (!document) {
      return res.status(404).json({ error: 'Documento no encontrado' });
    }

    // Resolve file path (handle both relative and absolute paths)
    const filePath = path.isAbsolute(document.filePath)
      ? document.filePath
      : path.resolve(document.filePath);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'Archivo no encontrado en el servidor' });
    }

    // Encode filename for proper handling of special characters
    const encodedFileName = encodeURIComponent(document.fileName);

    // Set headers for file download
    res.setHeader('Content-Disposition', `attachment; filename="${encodedFileName}"; filename*=UTF-8''${encodedFileName}`);
    res.setHeader('Content-Type', document.fileType);

    // Send file
    res.sendFile(filePath);
  } catch (error: any) {
    console.error('Error downloading document:', error);
    res.status(500).json({
      error: 'Error al descargar el documento',
    });
  }
};

