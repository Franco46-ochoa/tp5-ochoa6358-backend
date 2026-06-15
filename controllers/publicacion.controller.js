const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');
const { Op } = require('sequelize');

const publicacionCtrl = {};

publicacionCtrl.getPublicaciones = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Obtener todas las publicaciones'
    #swagger.description = 'Retorna todas las publicaciones incluyendo la información de los empleados asociados.'
    #swagger.responses[200] = {
      description: 'Lista de publicaciones obtenida con éxito.',
      schema: { $ref: '#/definitions/Publicacion' }
    }
  */
  try {
    const publicaciones = await Publicacion.findAll({
      include: [{
        model: Empleado,
        as: 'empleado'
      }]
    });
    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al obtener las publicaciones.' });
  }
};

publicacionCtrl.createPublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Agregar una publicación'
    #swagger.description = 'Agrega una publicación enviando al Empleado como propiedad.'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la publicación a agregar.',
      required: true,
      schema: { $ref: '#/definitions/Publicacion' }
    }
    #swagger.responses[200] = {
      description: 'Publicación agregada correctamente.',
    }
  */
  try {
    await Publicacion.create(req.body);
    res.json({ status: '1', msg: 'Publicacion guardada.' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
  }
};

publicacionCtrl.deletePublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Eliminar una publicación'
    #swagger.description = 'Elimina una publicación según su ID.'
    #swagger.parameters['id'] = { description: 'ID de la publicación' }
    #swagger.responses[200] = {
      description: 'Publicación eliminada correctamente.',
    }
  */
  try {
    await Publicacion.destroy({
      where: { id: req.params.id }
    });
    res.json({ status: '1', msg: 'Publicacion removed' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
  }
};

publicacionCtrl.editPublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Modificar una publicación'
    #swagger.description = 'Modifica los datos de una publicación existente.'
    #swagger.parameters['id'] = { description: 'ID de la publicación' }
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la publicación a modificar.',
      required: true,
      schema: { $ref: '#/definitions/Publicacion' }
    }
    #swagger.responses[200] = {
      description: 'Publicación modificada correctamente.',
    }
  */
  try {
    await Publicacion.update(req.body, {
      where: { id: req.params.id }
    });
    res.json({ status: '1', msg: 'Publicacion updated' });
  } catch (error) {
    res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
  }
};

publicacionCtrl.searchPublicaciones = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Buscar publicaciones por título y/o vigente'
    #swagger.description = 'Busca publicaciones combinando filtros de título (búsqueda parcial) y vigente (booleano). Se pueden enviar los parámetros como GET (query params) o POST (body).'
    #swagger.parameters['titulo'] = { description: 'Texto parcial del título', required: false }
    #swagger.parameters['vigente'] = { description: 'Estado vigente (true/false)', required: false }
    #swagger.responses[200] = {
      description: 'Lista de publicaciones filtrada.',
      schema: { $ref: '#/definitions/Publicacion' }
    }
  */
  try {
    const { titulo, vigente } = req.method === 'GET' ? req.query : req.body;
    const where = {};

    if (titulo) {
      where.titulo = { [Op.like]: `%${titulo}%` };
    }
    if (vigente !== undefined) {
      where.vigente = vigente === 'true' || vigente === true;
    }

    const publicaciones = await Publicacion.findAll({
      where,
      include: [{
        model: Empleado,
        as: 'empleado'
      }]
    });
    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({ status: '0', msg: 'Error al buscar publicaciones.' });
  }
};

module.exports = publicacionCtrl;