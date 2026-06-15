const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger_output.json');

const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:4200' }));

app.use('/api/socios', require('./routes/socio.route'));
app.use('/api/transacciones', require('./routes/transaccion.route'));
app.use('/api/empleados', require('./routes/empleado.route'));
app.use('/api/publicaciones', require('./routes/publicacion.route'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.set('port', process.env.PORT || 3000);

sequelize.sync({ force: false })
  .then(() => {
    console.log('Tablas de PostgreSQL sincronizadas');
    app.listen(app.get('port'), () => {
      console.log('Server started on port', app.get('port'));
    });
  })
  .catch(err => {
    console.error('No se pudo iniciar el servidor debido a un error en la BD:', err);
  });