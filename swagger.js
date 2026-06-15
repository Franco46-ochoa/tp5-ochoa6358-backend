const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API TP5 - Ochoa 6358',
    description: 'Documentación de la API para el TP Backend-Frontend.'
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http', 'https'],
  tags: [
    { name: 'Socios', description: 'Operaciones relacionadas con los socios.' },
    { name: 'Transacciones', description: 'Operaciones relacionadas con las transacciones.' },
    { name: 'Empleados', description: 'Operaciones relacionadas con los empleados.' },
    { name: 'Publicaciones', description: 'Operaciones relacionadas con las publicaciones.' }
  ],
  definitions: {
    Socio: {
      nombre: 'Juan',
      apellido: 'Perez',
      foto: 'https://ejemplo.com/foto.jpg',
      dni: '12345678',
      numeroSocio: 1001,
      activo: true
    },
    Transaccion: {
      idiomaOrigen: 'es',
      textoOrigen: 'Hola mundo',
      idiomaDestino: 'en',
      textoDestino: 'Hello world',
      emailCliente: 'juan@email.com'
    },
    Empleado: {
      apellido: 'Garcia',
      nombre: 'Martin',
      dni: '30456789',
      email: 'mgarcia@email.com'
    },
    Publicacion: {
      titulo: 'Novedades 2026',
      contenido: 'Contenido de la publicación...',
      imagenAsociada: 'data:image/png;base64,iVBORw0KGgo...',
      fechaPublicacion: '2026-06-15',
      vigente: true,
      empleadoId: 1
    }
  }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log(`Documentación generada en ${outputFile}`);
});