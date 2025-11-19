import { Router } from 'express';
import prisma from '../index';

const router = Router();

// GET /api/lookup/institutions - Get institutions with optional search
router.get('/institutions', async (req, res) => {
  try {
    const { search } = req.query;
    const where = search
      ? { name: { contains: search as string, mode: 'insensitive' as const } }
      : {};
    
    const institutions = await prisma.institution.findMany({
      where,
      take: 50,
      orderBy: { name: 'asc' },
    });
    
    res.json(institutions);
  } catch (error: any) {
    console.error('Error fetching institutions:', error);
    res.status(500).json({ error: 'Error al obtener las instituciones' });
  }
});

// GET /api/lookup/degrees - Get all degrees
router.get('/degrees', async (req, res) => {
  try {
    const degrees = await prisma.degree.findMany({
      orderBy: { name: 'asc' },
    });
    res.json(degrees);
  } catch (error: any) {
    console.error('Error fetching degrees:', error);
    res.status(500).json({ error: 'Error al obtener los grados' });
  }
});

// GET /api/lookup/fields-of-study - Get all fields of study
router.get('/fields-of-study', async (req, res) => {
  try {
    const fields = await prisma.fieldOfStudy.findMany({
      orderBy: { name: 'asc' },
    });
    res.json(fields);
  } catch (error: any) {
    console.error('Error fetching fields of study:', error);
    res.status(500).json({ error: 'Error al obtener los campos de estudio' });
  }
});

// GET /api/lookup/companies - Get companies with optional search
router.get('/companies', async (req, res) => {
  try {
    const { search } = req.query;
    const where = search
      ? { name: { contains: search as string, mode: 'insensitive' as const } }
      : {};
    
    const companies = await prisma.company.findMany({
      where,
      take: 50,
      orderBy: { name: 'asc' },
    });
    
    res.json(companies);
  } catch (error: any) {
    console.error('Error fetching companies:', error);
    res.status(500).json({ error: 'Error al obtener las empresas' });
  }
});

// GET /api/lookup/positions - Get positions with optional search
router.get('/positions', async (req, res) => {
  try {
    const { search } = req.query;
    const where = search
      ? { name: { contains: search as string, mode: 'insensitive' as const } }
      : {};
    
    const positions = await prisma.position.findMany({
      where,
      take: 50,
      orderBy: { name: 'asc' },
    });
    
    res.json(positions);
  } catch (error: any) {
    console.error('Error fetching positions:', error);
    res.status(500).json({ error: 'Error al obtener las posiciones' });
  }
});

// GET /api/lookup/countries - Get all countries
router.get('/countries', async (req, res) => {
  try {
    const countries = await prisma.country.findMany({
      orderBy: { name: 'asc' },
    });
    res.json(countries);
  } catch (error: any) {
    console.error('Error fetching countries:', error);
    res.status(500).json({ error: 'Error al obtener los países' });
  }
});

// GET /api/lookup/cities - Get cities by country
router.get('/cities', async (req, res) => {
  try {
    const { countryId } = req.query;
    const where = countryId ? { countryId: parseInt(countryId as string) } : {};
    
    const cities = await prisma.city.findMany({
      where,
      orderBy: { name: 'asc' },
    });
    
    res.json(cities);
  } catch (error: any) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ error: 'Error al obtener las ciudades' });
  }
});

export default router;

