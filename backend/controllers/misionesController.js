const Misiones = require('../models/misionesModel');

// GET /api/misiones — lista todas las misiones del sistema
const getAll = (req, res) => {
  Misiones.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET /api/misiones/:id — devuelve una misión por su ID
const getById = (req, res) => {
  Misiones.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ mensaje: 'Misión no encontrada' });
    res.status(200).json(results[0]);
  });
};

// POST /api/misiones — registra una nueva misión de reconocimiento
const create = (req, res) => {
  const { codigo, nombre, fecha, estado, zona_id, objetivo } = req.body;

  // Validación: todos los campos son obligatorios para operar una misión
  if (!codigo || !nombre || !fecha || !estado || !zona_id || !objetivo) {
    return res.status(400).json({ mensaje: 'Codigo, nombre, fecha, estado, zona_id y objetivo son obligatorios' });
  }

  // Validación: estado solo acepta valores operativos del sistema HOUND
  const estadosPermitidos = ['planeada', 'en_progreso', 'completada', 'cancelada'];
  if (!estadosPermitidos.includes(estado)) {
    return res.status(400).json({ mensaje: 'estado debe ser: planeada, en_progreso, completada o cancelada' });
  }

  // Validación: el código de misión debe ser único en el sistema
  Misiones.findByCodigo(codigo, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0)
      return res.status(400).json({ mensaje: `El código ${codigo} ya está registrado en otra misión` });

    Misiones.create({ codigo, nombre, fecha, estado, zona_id, objetivo }, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ mensaje: 'Misión registrada correctamente', id: result.insertId });
    });
  });
};

// PUT /api/misiones/:id — actualiza los datos de una misión
const update = (req, res) => {
  const { codigo, nombre, fecha, estado, zona_id, objetivo } = req.body;

  if (!codigo || !nombre || !fecha || !estado || !zona_id || !objetivo) {
    return res.status(400).json({ mensaje: 'Codigo, nombre, fecha, estado, zona_id y objetivo son obligatorios' });
  }

  const estadosPermitidos = ['planeada', 'en_progreso', 'completada', 'cancelada'];
  if (!estadosPermitidos.includes(estado)) {
    return res.status(400).json({ mensaje: 'estado debe ser: planeada, en_progreso, completada o cancelada' });
  }

  Misiones.update(req.params.id, { codigo, nombre, fecha, estado, zona_id, objetivo }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Misión no encontrada' });
    res.status(200).json({ mensaje: 'Misión actualizada correctamente' });
  });
};

// DELETE /api/misiones/:id — elimina una misión del sistema
const deleteMision = (req, res) => {
  Misiones.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Misión no encontrada' });
    res.status(200).json({ mensaje: 'Misión eliminada correctamente' });
  });
};

// GET /api/misiones/estado/:estado — ENDPOINT EXTRA: filtra misiones por estado
const getByEstado = (req, res) => {
  const estadosPermitidos = ['planeada', 'en_progreso', 'completada', 'cancelada'];
  if (!estadosPermitidos.includes(req.params.estado)) {
    return res.status(400).json({ mensaje: 'Estado inválido. Usa: planeada, en_progreso, completada o cancelada' });
  }
  Misiones.getByEstado(req.params.estado, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { getAll, getById, create, update, delete: deleteMision, getByEstado };
