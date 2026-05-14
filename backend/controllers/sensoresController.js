const Sensores = require('../models/sensoresModel');

// GET /api/sensores — lista todos los sensores del dron
const getAll = (req, res) => {
  Sensores.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET /api/sensores/:id — devuelve un sensor por su ID
const getById = (req, res) => {
  Sensores.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ mensaje: 'Sensor no encontrado' });
    res.status(200).json(results[0]);
  });
};

// POST /api/sensores — registra un nuevo sensor en el sistema
const create = (req, res) => {
  const { nombre, tipo, estado, alcance_metros, precision_dato } = req.body;

  // Validación: todos los campos son obligatorios para operar el sensor
  if (!nombre || !tipo || !estado || !alcance_metros || !precision_dato) {
    return res.status(400).json({ mensaje: 'Nombre, tipo, estado, alcance_metros y precision_dato son obligatorios' });
  }

  // Validación: estado solo puede tener valores válidos del sistema
  const estadosPermitidos = ['activo', 'mantenimiento', 'inactivo'];
  if (!estadosPermitidos.includes(estado)) {
    return res.status(400).json({ mensaje: 'estado debe ser: activo, mantenimiento o inactivo' });
  }

  // Validación: alcance debe ser un número positivo
  if (isNaN(alcance_metros) || alcance_metros <= 0) {
    return res.status(400).json({ mensaje: 'alcance_metros debe ser un número mayor a 0' });
  }

  Sensores.create({ nombre, tipo, estado, alcance_metros, precision_dato }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Sensor registrado correctamente', id: result.insertId });
  });
};

// PUT /api/sensores/:id — actualiza un sensor existente
const update = (req, res) => {
  const { nombre, tipo, estado, alcance_metros, precision_dato } = req.body;

  if (!nombre || !tipo || !estado || !alcance_metros || !precision_dato) {
    return res.status(400).json({ mensaje: 'Nombre, tipo, estado, alcance_metros y precision_dato son obligatorios' });
  }

  const estadosPermitidos = ['activo', 'mantenimiento', 'inactivo'];
  if (!estadosPermitidos.includes(estado)) {
    return res.status(400).json({ mensaje: 'estado debe ser: activo, mantenimiento o inactivo' });
  }

  Sensores.update(req.params.id, { nombre, tipo, estado, alcance_metros, precision_dato }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Sensor no encontrado' });
    res.status(200).json({ mensaje: 'Sensor actualizado correctamente' });
  });
};

// DELETE /api/sensores/:id — elimina un sensor del sistema
const deleteSensor = (req, res) => {
  Sensores.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Sensor no encontrado' });
    res.status(200).json({ mensaje: 'Sensor eliminado correctamente' });
  });
};

// GET /api/sensores/activos — ENDPOINT EXTRA: sensores operativos listos para misión
const getActivos = (req, res) => {
  Sensores.getActivos((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { getAll, getById, create, update, delete: deleteSensor, getActivos };
