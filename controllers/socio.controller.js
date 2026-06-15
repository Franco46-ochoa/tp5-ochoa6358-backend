const Socio = require('../models/socio.model');

const socioCtrl = {};

socioCtrl.getSocios = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Obtener todos los socios'
    #swagger.description = 'Retorna una lista de todos los socios.'
    #swagger.responses[200] = {
      description: 'Lista de socios obtenida con éxito.',
      schema: { $ref: '#/definitions/Socio' }
    }
  */
  try {
    const socios = await Socio.findAll();
    res.json(socios);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener los socios.' });
  }
};

socioCtrl.getSociosActivos = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Obtener socios activos'
    #swagger.description = 'Retorna una lista de socios con activo=true.'
    #swagger.responses[200] = {
      description: 'Lista de socios activos obtenida con éxito.',
      schema: { $ref: '#/definitions/Socio' }
    }
  */
  try {
    const socios = await Socio.findAll({ where: { activo: true } });
    res.json(socios);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener los socios activos.' });
  }
};

socioCtrl.createSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Agregar un socio'
    #swagger.description = 'Agrega un socio a la lista de socios.'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos del socio a agregar.',
      required: true,
      schema: { $ref: '#/definitions/Socio' }
    }
    #swagger.responses[200] = {
      description: 'Socio agregado correctamente.',
    }
  */
  try {
    await Socio.create(req.body);
    res.json({ status: '1', msg: 'Socio guardado.' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
  }
};

socioCtrl.getSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Obtener un socio por ID'
    #swagger.description = 'Retorna un socio según su ID.'
    #swagger.parameters['id'] = { description: 'ID del socio' }
    #swagger.responses[200] = {
      description: 'Socio encontrado.',
      schema: { $ref: '#/definitions/Socio' }
    }
  */
  try {
    const socio = await Socio.findByPk(req.params.id);
    if (!socio) {
      return res.status(404).json({ status: '0', msg: 'Socio no encontrado.' });
    }
    res.json(socio);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener el socio.' });
  }
};

socioCtrl.editSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Modificar un socio'
    #swagger.description = 'Modifica los datos de un socio existente.'
    #swagger.parameters['id'] = { description: 'ID del socio' }
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos del socio a modificar.',
      required: true,
      schema: { $ref: '#/definitions/Socio' }
    }
    #swagger.responses[200] = {
      description: 'Socio modificado correctamente.',
    }
  */
  try {
    await Socio.update(req.body, {
      where: { id: req.params.id }
    });
    res.json({ status: '1', msg: 'Socio updated' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
  }
};

socioCtrl.deleteSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Eliminar un socio'
    #swagger.description = 'Elimina un socio según su ID.'
    #swagger.parameters['id'] = { description: 'ID del socio' }
    #swagger.responses[200] = {
      description: 'Socio eliminado correctamente.',
    }
  */
  try {
    await Socio.destroy({
      where: { id: req.params.id }
    });
    res.json({ status: '1', msg: 'Socio removed' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
  }
};

module.exports = socioCtrl;