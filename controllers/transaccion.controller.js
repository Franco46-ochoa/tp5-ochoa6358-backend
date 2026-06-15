const Transaccion = require('../models/transaccion.model');

const transaccionCtrl = {};

transaccionCtrl.getTransacciones = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Obtener todas las transacciones'
    #swagger.description = 'Retorna una lista de todas las transacciones registradas.'
    #swagger.responses[200] = {
      description: 'Lista de transacciones obtenida con éxito.',
      schema: { $ref: '#/definitions/Transaccion' }
    }
  */
  try {
    const transacciones = await Transaccion.findAll();
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones.' });
  }
};

transaccionCtrl.createTransaccion = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Agregar una transacción'
    #swagger.description = 'Agrega una transacción al log de operaciones.'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la transacción a agregar.',
      required: true,
      schema: { $ref: '#/definitions/Transaccion' }
    }
    #swagger.responses[200] = {
      description: 'Transacción agregada correctamente.',
    }
  */
  try {
    await Transaccion.create(req.body);
    res.json({ status: '1', msg: 'Transaccion guardada.' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
  }
};

transaccionCtrl.getByEmail = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Obtener transacciones por email'
    #swagger.description = 'Retorna el histórico de transacciones de un determinado cliente usando su email como clave.'
    #swagger.parameters['email'] = { description: 'Email del cliente' }
    #swagger.responses[200] = {
      description: 'Lista de transacciones del cliente.',
      schema: { $ref: '#/definitions/Transaccion' }
    }
  */
  try {
    const transacciones = await Transaccion.findAll({
      where: { emailCliente: req.params.email }
    });
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones.' });
  }
};

transaccionCtrl.getByOrigenDestino = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Obtener transacciones por idioma origen y destino'
    #swagger.description = 'Retorna todas las transacciones que tengan como origen y destino los idiomas recibidos como parámetro. Ej. es-español, fr-frances, en-ingles.'
    #swagger.parameters['idiomaOrigen'] = { description: 'Idioma de origen (ej. es, fr, en)' }
    #swagger.parameters['idiomaDestino'] = { description: 'Idioma de destino (ej. es, fr, en)' }
    #swagger.responses[200] = {
      description: 'Lista de transacciones filtrada por idiomas.',
      schema: { $ref: '#/definitions/Transaccion' }
    }
  */
  try {
    const transacciones = await Transaccion.findAll({
      where: {
        idiomaOrigen: req.params.idiomaOrigen,
        idiomaDestino: req.params.idiomaDestino
      }
    });
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones.' });
  }
};

module.exports = transaccionCtrl;