# LTI - Talent Tracking System  | EN

This project is a full-stack application with a React frontend and an Express backend using Prisma as an ORM. The frontend is initiated with Create React App, and the backend is written in TypeScript.

## Directory and File Explanation

- `backend/`: Contains the server-side code written in Node.js.
  - `src/`: Contains the source code for the backend.
    - `index.ts`:  The entry point for the backend server.
  - `prisma/`: Contains the Prisma schema file for ORM.
  - `tsconfig.json`: TypeScript configuration file.
  - `.env`: Contains the environment variables.
- `frontend/`: Contains the client-side code written in React.
  - `src/`: Contains the source code for the frontend.
  - `public/`: Contains static files such as the HTML file and images.
  - `build/`: Contains the production-ready build of the frontend.
- `docker-compose.yml`: Contains the Docker Compose configuration to manage your application's services.
- `README.md`: This file contains information about the project and instructions on how to run it.

## Project Structure

The project is divided into two main directories: `frontend` and `backend`.

### Frontend

The frontend is a React application, and its main files are located in the `src` directory. The `public` directory contains static assets, and the build directory contains the production `build` of the application.

### Backend

El backend es una aplicación Express escrita en TypeScript.
- The `src` directory contains the source code
- The `prisma` directory contains the Prisma schema.

## First steps

To get started with this project, follow these steps:

1. Clone the repo
2. install the dependencias for frontend and backend
```sh
cd frontend
npm install

cd ../backend
npm install
```
3. Build the backend server
```
cd backend
npm run build
````
4. Run the backend server
```
cd backend
npm run dev 
```

5. In a new terminal window, build the frontend server:
```
cd frontend
npm run build
```
6. Start the frontend server
```
cd frontend
npm start
```

The backend server will be running at http://localhost:3010, and the frontend will be available at http://localhost:3000.

## Docker y PostgreSQL

This project uses Docker to run a PostgreSQL database. Here's how to get it up and running:

Install Docker on your machine if you haven't done so already. You can download it here.
Navigate to the root directory of the project in your terminal.
Run the following command to start the Docker container:
```
docker-compose up -d
```
This will start a PostgreSQL database in a Docker container. The -d flag runs the container in detached mode, meaning it runs in the background.

To access the PostgreSQL database, you can use any PostgreSQL client with the following connection details:
 - Host: localhost
 - Port: 5432
 - User: postgres
 - Password: password
 - Database: mydatabase

Please replace User, Password, and Database with the actual user, password, and database name specified in your .env file.

To stop the Docker container, run the following command:
```
docker-compose down
```

# LTI - Sistema de Seguimiento de Talento  | ES

Este proyecto es una aplicación full-stack con un frontend en React y un backend en Express usando Prisma como ORM. El frontend se inicia con Create React App y el backend está escrito en TypeScript.

## Explicación de Directorios y Archivos

- `backend/`: Contiene el código del lado del servidor escrito en Node.js.
  - `src/`: Contiene el código fuente para el backend.
    - `index.ts`: El punto de entrada para el servidor backend.
  - `prisma/`: Contiene el archivo de esquema de Prisma para ORM.
  - `tsconfig.json`: Archivo de configuración de TypeScript.
  - `.env`: Contiene las variables de entorno.
- `frontend/`: Contiene el código del lado del cliente escrito en React.
  - `src/`: Contiene el código fuente para el frontend.
  - `public/`: Contiene archivos estáticos como el archivo HTML e imágenes.
  - `build/`: Contiene la construcción lista para producción del frontend.
- `docker-compose.yml`: Contiene la configuración de Docker Compose para gestionar los servicios de tu aplicación.
- `README.md`: Este archivo contiene información sobre el proyecto e instrucciones sobre cómo ejecutarlo.

## Estructura del Proyecto

El proyecto está dividido en dos directorios principales: `frontend` y `backend`.

### Frontend

El frontend es una aplicación React y sus archivos principales están ubicados en el directorio `src`. El directorio `public` contiene activos estáticos y el directorio `build` contiene la construcción de producción de la aplicación.

### Backend

El backend es una aplicación Express escrita en TypeScript.
- El directorio `src` contiene el código fuente
- El directorio `prisma` contiene el esquema de Prisma.

## Primeros Pasos

Para comenzar con este proyecto, sigue estos pasos:

1. Clona el repositorio.
2. Instala las dependencias para el frontend y el backend:
```sh
cd frontend
npm install

cd ../backend
npm install
```
3. Construye el servidor backend:
```
cd backend
npm run build
````
4. Inicia el servidor backend:
```
cd backend
npm run dev 
```

5. En una nueva ventana de terminal, construye el servidor frontend:
```
cd frontend
npm run build
```
6. Inicia el servidor frontend:
```
cd frontend
npm start
```

El servidor backend estará corriendo en http://localhost:3010 y el frontend estará disponible en http://localhost:3000.

## Docker y PostgreSQL

Este proyecto usa Docker para ejecutar una base de datos PostgreSQL. Así es cómo ponerlo en marcha:

Instala Docker en tu máquina si aún no lo has hecho. Puedes descargarlo desde aquí.
Navega al directorio raíz del proyecto en tu terminal.
Ejecuta el siguiente comando para iniciar el contenedor Docker:
```
docker-compose up -d
```
Esto iniciará una base de datos PostgreSQL en un contenedor Docker. La bandera -d corre el contenedor en modo separado, lo que significa que se ejecuta en segundo plano.

Para acceder a la base de datos PostgreSQL, puedes usar cualquier cliente PostgreSQL con los siguientes detalles de conexión:
 - Host: localhost
 - Port: 5432
 - User: LTIdbUser
 - Password: D1ymf8wyQEGthFR1E9xhCq
 - Database: LTIdb

Para detener el contenedor Docker, ejecuta el siguiente comando:
```
docker-compose down
```

## Base de Datos y Migraciones

### Configuración de la Base de Datos

El archivo `.env` en el directorio `backend` debe contener la siguiente configuración:
```
DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb?schema=public"
```

### Ejecutar Migraciones

Para crear las tablas en la base de datos, ejecuta las migraciones de Prisma:

```sh
cd backend
npx prisma migrate dev
```

Esto creará todas las tablas necesarias:
- **Tablas principales**: Candidate, Education, WorkExperience, Document
- **Tablas mantenedoras**: Institution, Degree, FieldOfStudy, Company, Position, Country, City

### Poblar Tablas Mantenedoras con Datos de Prueba

Para poblar las tablas mantenedoras con datos de prueba (instituciones, grados académicos, empresas, posiciones, etc.), ejecuta el seed:

```sh
cd backend
npx prisma db seed
```

Si el comando anterior no funciona debido a problemas con ts-node, puedes ejecutarlo directamente con Node después de compilar:

```sh
cd backend
npx tsc prisma/seed.ts --outDir prisma --esModuleInterop --resolveJsonModule --skipLibCheck
node prisma/seed.js
```

El seed incluye:
- **Países**: México, Estados Unidos, España, Argentina, Colombia
- **Ciudades**: Principales ciudades de cada país
- **Instituciones**: 10 universidades e institutos reconocidos
- **Grados Académicos**: 8 tipos de grados (Bachillerato, Licenciatura, Maestría, Doctorado, etc.)
- **Campos de Estudio**: 15 campos (Ingeniería en Sistemas, Medicina, Derecho, etc.)
- **Empresas**: 15 empresas tecnológicas y de consultoría
- **Posiciones**: 20 posiciones comunes en tecnología y negocios

## Funcionalidades del Sistema

### Funcionalidad: Añadir Candidato al Sistema

#### Descripción

El sistema permite a los reclutadores añadir candidatos al sistema ATS (Applicant Tracking System) con toda su información personal, educación, experiencia laboral y documentos.

#### Características Implementadas

1. **Formulario Completo de Candidato**
   - Información personal: nombre, apellido, email, teléfono, dirección
   - Validación de campos requeridos y formatos
   - Sanitización de inputs para prevenir XSS

2. **Gestión de Educación**
   - Múltiples entradas de educación
   - Autocompletado para instituciones educativas (desde tabla mantenedora)
   - Lista desplegable para grados académicos (desde tabla mantenedora)
   - Autocompletado para campos de estudio (desde tabla mantenedora)
   - Fechas de inicio y fin
   - Descripción opcional

3. **Gestión de Experiencia Laboral**
   - Múltiples entradas de experiencia
   - Autocompletado para empresas (desde tabla mantenedora)
   - Autocompletado para posiciones (desde tabla mantenedora)
   - Fechas de inicio y fin
   - Descripción y responsabilidades

4. **Carga de Documentos**
   - Subida de CV en formato PDF, DOC o DOCX
   - Validación de tipo y tamaño de archivo (máximo 10MB)
   - Almacenamiento seguro en el servidor

5. **Validaciones**
   - Frontend: Validación en tiempo real con Yup
   - Backend: Validación con express-validator
   - Validación de email, teléfono, fechas
   - Validación de archivos

6. **Seguridad**
   - Rate limiting para prevenir ataques
   - Sanitización de inputs
   - Validación de tipos MIME de archivos
   - Nombres de archivos únicos y seguros
   - Headers de seguridad con Helmet
   - CORS restrictivo

#### Endpoints de API

#### Candidatos
- `POST /api/candidates` - Crear nuevo candidato
  - Body: FormData con campos del candidato, educations (JSON string), workExperiences (JSON string), y cv (archivo opcional)
- `GET /api/candidates?page=1&pageSize=10` - Listar candidatos con paginación
  - Query params:
    - `page` (opcional, default: 1): Número de página
    - `pageSize` (opcional, default: 10): Cantidad de candidatos por página
  - Response: Objeto con `candidates` (array) y `pagination` (objeto con información de paginación)
- `GET /api/candidates/documents/:documentId/download` - Descargar documento (CV) de un candidato
  - Path params:
    - `documentId`: ID del documento a descargar

#### Lookup (Tablas Mantenedoras)
- `GET /api/lookup/institutions?search=...` - Obtener instituciones (con búsqueda opcional)
- `GET /api/lookup/degrees` - Obtener todos los grados académicos
- `GET /api/lookup/fields-of-study` - Obtener todos los campos de estudio
- `GET /api/lookup/companies?search=...` - Obtener empresas (con búsqueda opcional)
- `GET /api/lookup/positions?search=...` - Obtener posiciones (con búsqueda opcional)
- `GET /api/lookup/countries` - Obtener todos los países
- `GET /api/lookup/cities?countryId=...` - Obtener ciudades por país

### Uso

#### Añadir Candidato

1. Accede al dashboard en http://localhost:3000
2. Haz clic en el botón "Añadir Candidato"
3. Completa el formulario con la información del candidato
4. Añade educación y experiencia laboral usando los botones "+ Añadir"
5. Sube el CV del candidato (opcional)
6. Haz clic en "Guardar Candidato"
7. Verás un mensaje de confirmación y serás redirigido al dashboard

#### Ver Lista de Candidatos

1. Desde el dashboard, haz clic en el botón "Ver Candidatos"
2. O accede directamente a http://localhost:3000/candidates
3. La lista muestra 10 candidatos por página con paginación
4. Cada candidato se muestra como una ficha desplegable (acordeón)
5. Haz clic en una ficha para expandirla y ver todos los detalles:
   - Información personal completa
   - Educación (institución, grado, campo de estudio, fechas)
   - Experiencia laboral (empresa, posición, fechas, responsabilidades)
   - Documentos subidos con opción de descarga
6. Solo una ficha puede estar abierta a la vez
7. Usa los botones "Anterior" y "Siguiente" para navegar entre páginas
8. Haz clic en el botón "📥 Descargar" en cualquier documento para descargarlo

### Funcionalidad: Lista de Candidatos

#### Descripción

El sistema permite visualizar todos los candidatos registrados en un formato de fichas desplegables (acordeón) con paginación y funcionalidad de descarga de documentos.

#### Características Implementadas

1. **Vista de Acordeón**
   - Fichas desplegables donde cada candidato se muestra con su nombre y correo en el encabezado
   - Solo una ficha puede estar abierta a la vez para mejor organización
   - Animación suave al expandir/contraer fichas

2. **Paginación**
   - Muestra 10 candidatos por página
   - Controles de navegación (Anterior/Siguiente)
   - Información de paginación (página actual, total de páginas, total de candidatos)
   - Navegación automática al inicio de la página al cambiar de página

3. **Información Completa**
   - Al expandir una ficha, se muestra:
     - Información personal (ID, teléfono, dirección, fecha de registro)
     - Educación completa con relaciones a instituciones, grados y campos de estudio
     - Experiencia laboral completa con relaciones a empresas y posiciones
     - Documentos subidos con detalles (nombre, tamaño, tipo)

4. **Descarga de Documentos**
   - Botón de descarga para cada documento (CV) subido
   - Descarga directa del archivo con su nombre original
   - Indicador de estado durante la descarga
   - Manejo de errores si el archivo no está disponible

5. **Diseño Responsive**
   - Adaptado para dispositivos móviles y tablets
   - Layout flexible que se ajusta al tamaño de pantalla

### Notas Técnicas

- Los archivos CV se almacenan en `backend/uploads/cvs/`
- Las tablas mantenedoras se pueden poblar ejecutando el seed
- El sistema crea automáticamente nuevos registros en las tablas mantenedoras si el usuario ingresa valores que no existen
- Todos los datos se validan tanto en frontend como en backend
- La paginación se realiza en el backend para optimizar el rendimiento
- Los archivos se descargan directamente desde el servidor con sus nombres originales
- El sistema maneja correctamente caracteres especiales en nombres de archivos