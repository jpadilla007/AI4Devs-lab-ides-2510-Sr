"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var countries, mexico, usa, spain;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('🌱 Iniciando seed de datos...');
                    return [4 /*yield*/, Promise.all([
                            prisma.country.upsert({
                                where: { code: 'MX' },
                                update: {},
                                create: { name: 'México', code: 'MX' }
                            }),
                            prisma.country.upsert({
                                where: { code: 'US' },
                                update: {},
                                create: { name: 'Estados Unidos', code: 'US' }
                            }),
                            prisma.country.upsert({
                                where: { code: 'ES' },
                                update: {},
                                create: { name: 'España', code: 'ES' }
                            }),
                            prisma.country.upsert({
                                where: { code: 'AR' },
                                update: {},
                                create: { name: 'Argentina', code: 'AR' }
                            }),
                            prisma.country.upsert({
                                where: { code: 'CO' },
                                update: {},
                                create: { name: 'Colombia', code: 'CO' }
                            }),
                        ])];
                case 1:
                    countries = _a.sent();
                    mexico = countries.find(function (c) { return c.code === 'MX'; });
                    usa = countries.find(function (c) { return c.code === 'US'; });
                    spain = countries.find(function (c) { return c.code === 'ES'; });
                    return [4 /*yield*/, Promise.all([
                            prisma.city.upsert({
                                where: { id: 1 },
                                update: {},
                                create: { name: 'Ciudad de México', countryId: mexico.id }
                            }),
                            prisma.city.upsert({
                                where: { id: 2 },
                                update: {},
                                create: { name: 'Guadalajara', countryId: mexico.id }
                            }),
                            prisma.city.upsert({
                                where: { id: 3 },
                                update: {},
                                create: { name: 'Monterrey', countryId: mexico.id }
                            }),
                            prisma.city.upsert({
                                where: { id: 4 },
                                update: {},
                                create: { name: 'New York', countryId: usa.id }
                            }),
                            prisma.city.upsert({
                                where: { id: 5 },
                                update: {},
                                create: { name: 'Madrid', countryId: spain.id }
                            }),
                        ])];
                case 2:
                    _a.sent();
                    // Crear instituciones educativas
                    return [4 /*yield*/, Promise.all([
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
                                skipDuplicates: true
                            }),
                        ])];
                case 3:
                    // Crear instituciones educativas
                    _a.sent();
                    // Crear grados académicos
                    return [4 /*yield*/, Promise.all([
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
                                skipDuplicates: true
                            }),
                        ])];
                case 4:
                    // Crear grados académicos
                    _a.sent();
                    // Crear campos de estudio
                    return [4 /*yield*/, Promise.all([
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
                                skipDuplicates: true
                            }),
                        ])];
                case 5:
                    // Crear campos de estudio
                    _a.sent();
                    // Crear empresas
                    return [4 /*yield*/, Promise.all([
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
                                skipDuplicates: true
                            }),
                        ])];
                case 6:
                    // Crear empresas
                    _a.sent();
                    // Crear posiciones
                    return [4 /*yield*/, Promise.all([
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
                                skipDuplicates: true
                            }),
                        ])];
                case 7:
                    // Crear posiciones
                    _a.sent();
                    console.log('✅ Seed completado exitosamente!');
                    return [2 /*return*/];
            }
        });
    });
}
main()["catch"](function (e) {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
})["finally"](function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
