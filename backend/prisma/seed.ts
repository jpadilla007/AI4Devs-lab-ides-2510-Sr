import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de datos...');

  // Crear países
  const countries = await Promise.all([
    prisma.country.upsert({
      where: { code: 'MX' },
      update: {},
      create: { name: 'México', code: 'MX' },
    }),
    prisma.country.upsert({
      where: { code: 'US' },
      update: {},
      create: { name: 'Estados Unidos', code: 'US' },
    }),
    prisma.country.upsert({
      where: { code: 'ES' },
      update: {},
      create: { name: 'España', code: 'ES' },
    }),
    prisma.country.upsert({
      where: { code: 'AR' },
      update: {},
      create: { name: 'Argentina', code: 'AR' },
    }),
    prisma.country.upsert({
      where: { code: 'CO' },
      update: {},
      create: { name: 'Colombia', code: 'CO' },
    }),
  ]);

  // Crear ciudades
  const mexico = countries.find(c => c.code === 'MX')!;
  const usa = countries.find(c => c.code === 'US')!;
  const spain = countries.find(c => c.code === 'ES')!;

  await Promise.all([
    prisma.city.upsert({
      where: { id: 1 },
      update: {},
      create: { name: 'Ciudad de México', countryId: mexico.id },
    }),
    prisma.city.upsert({
      where: { id: 2 },
      update: {},
      create: { name: 'Guadalajara', countryId: mexico.id },
    }),
    prisma.city.upsert({
      where: { id: 3 },
      update: {},
      create: { name: 'Monterrey', countryId: mexico.id },
    }),
    prisma.city.upsert({
      where: { id: 4 },
      update: {},
      create: { name: 'New York', countryId: usa.id },
    }),
    prisma.city.upsert({
      where: { id: 5 },
      update: {},
      create: { name: 'Madrid', countryId: spain.id },
    }),
  ]);

  // Crear instituciones educativas
  await Promise.all([
    prisma.institution.createMany({
      data: [
        { name: 'Universidad Nacional Autónoma de México', country: 'México', type: 'universidad' },
        { name: 'Instituto Tecnológico de Estudios Superiores de Monterrey', country: 'México', type: 'universidad' },
        { name: 'Universidad de Guadalajara', country: 'México', type: 'universidad' },
        { name: 'Instituto Politécnico Nacional', country: 'México', type: 'universidad' },
        { name: 'Harvard University', country: 'Estados Unidos', type: 'universidad' },
        { name: 'Massachusetts Institute of Technology', country: 'Estados Unidos', type: 'universidad' },
        { name: 'Stanford University', country: 'Estados Unidos', type: 'universidad' },
        { name: 'Universidad Complutense de Madrid', country: 'España', type: 'universidad' },
        { name: 'Universidad de Barcelona', country: 'España', type: 'universidad' },
        { name: 'Universidad de Buenos Aires', country: 'Argentina', type: 'universidad' },
      ],
      skipDuplicates: true,
    }),
  ]);

  // Crear grados académicos
  await Promise.all([
    prisma.degree.createMany({
      data: [
        { name: 'Bachillerato', level: 'bachiller' },
        { name: 'Técnico Superior', level: 'tecnico' },
        { name: 'Licenciatura', level: 'licenciatura' },
        { name: 'Ingeniería', level: 'licenciatura' },
        { name: 'Maestría', level: 'maestria' },
        { name: 'Doctorado', level: 'doctorado' },
        { name: 'Especialización', level: 'especializacion' },
        { name: 'Diplomado', level: 'diplomado' },
      ],
      skipDuplicates: true,
    }),
  ]);

  // Crear campos de estudio
  await Promise.all([
    prisma.fieldOfStudy.createMany({
      data: [
        { name: 'Ingeniería en Sistemas', category: 'Tecnología' },
        { name: 'Ingeniería en Software', category: 'Tecnología' },
        { name: 'Ingeniería en Informática', category: 'Tecnología' },
        { name: 'Ciencias de la Computación', category: 'Tecnología' },
        { name: 'Administración de Empresas', category: 'Negocios' },
        { name: 'Contaduría', category: 'Negocios' },
        { name: 'Marketing', category: 'Negocios' },
        { name: 'Medicina', category: 'Salud' },
        { name: 'Derecho', category: 'Derecho' },
        { name: 'Psicología', category: 'Ciencias Sociales' },
        { name: 'Comunicación', category: 'Ciencias Sociales' },
        { name: 'Diseño Gráfico', category: 'Arte y Diseño' },
        { name: 'Arquitectura', category: 'Ingeniería' },
        { name: 'Ingeniería Industrial', category: 'Ingeniería' },
        { name: 'Ingeniería Mecánica', category: 'Ingeniería' },
      ],
      skipDuplicates: true,
    }),
  ]);

  // Crear empresas
  await Promise.all([
    prisma.company.createMany({
      data: [
        { name: 'Google', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'Microsoft', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'Amazon', industry: 'E-commerce', country: 'Estados Unidos' },
        { name: 'Apple', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'Meta', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'IBM', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'Oracle', industry: 'Tecnología', country: 'Estados Unidos' },
        { name: 'Accenture', industry: 'Consultoría', country: 'Estados Unidos' },
        { name: 'Softtek', industry: 'Tecnología', country: 'México' },
        { name: 'Tata Consultancy Services', industry: 'Tecnología', country: 'India' },
        { name: 'Infosys', industry: 'Tecnología', country: 'India' },
        { name: 'Wipro', industry: 'Tecnología', country: 'India' },
        { name: 'Globant', industry: 'Tecnología', country: 'Argentina' },
        { name: 'Mercado Libre', industry: 'E-commerce', country: 'Argentina' },
        { name: 'Rappi', industry: 'Delivery', country: 'Colombia' },
      ],
      skipDuplicates: true,
    }),
  ]);

  // Crear posiciones
  await Promise.all([
    prisma.position.createMany({
      data: [
        { name: 'Desarrollador de Software', category: 'Desarrollo', department: 'IT' },
        { name: 'Desarrollador Full Stack', category: 'Desarrollo', department: 'IT' },
        { name: 'Desarrollador Frontend', category: 'Desarrollo', department: 'IT' },
        { name: 'Desarrollador Backend', category: 'Desarrollo', department: 'IT' },
        { name: 'Desarrollador Mobile', category: 'Desarrollo', department: 'IT' },
        { name: 'Arquitecto de Software', category: 'Arquitectura', department: 'IT' },
        { name: 'Ingeniero de DevOps', category: 'Infraestructura', department: 'IT' },
        { name: 'QA Engineer', category: 'Calidad', department: 'IT' },
        { name: 'Scrum Master', category: 'Gestión', department: 'IT' },
        { name: 'Product Manager', category: 'Producto', department: 'Producto' },
        { name: 'Project Manager', category: 'Gestión', department: 'Proyectos' },
        { name: 'Analista de Negocios', category: 'Análisis', department: 'Negocios' },
        { name: 'Gerente de Proyecto', category: 'Gestión', department: 'Proyectos' },
        { name: 'Diseñador UX/UI', category: 'Diseño', department: 'Diseño' },
        { name: 'Data Scientist', category: 'Datos', department: 'IT' },
        { name: 'Data Analyst', category: 'Datos', department: 'IT' },
        { name: 'Ingeniero de Datos', category: 'Datos', department: 'IT' },
        { name: 'Security Engineer', category: 'Seguridad', department: 'IT' },
        { name: 'Tech Lead', category: 'Liderazgo', department: 'IT' },
        { name: 'CTO', category: 'Ejecutivo', department: 'IT' },
      ],
      skipDuplicates: true,
    }),
  ]);

  console.log('✅ Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

