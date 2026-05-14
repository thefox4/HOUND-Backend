const Victimas = require('../models/victimasModel');

// GET /api/victimas — lista todas las víctimas detectadas
const getAll = (req, res) => {
  Victimas.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET /api/victimas/:id — devuelve una víctima por su ID
const getById = (req, res) => {
  Victimas.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ mensaje: 'Víctima no encontrada' });
    res.status(200).json(results[0]);
  });
};

// POST /api/victimas — registra una víctima detectada por el dron
const create = (req, res) => {
  const { nombre, edad, estado_salud, ubicacion_detectada, mision_id } = req.body;

  // Validación: todos los campos son obligatorios para el registro de rescate
  if (!nombre || !edad || !estado_salud || !ubicacion_detectada || !mision_id) {
    return res.status(400).json({ mensaje: 'Nombre, edad, estado_salud, ubicacion_detectada y mision_id son obligatorios' });
  }

  // Validación: edad debe ser un número positivo real
  if (isNaN(edad) || edad <= 0 || edad > 120) {
    return res.status(400).json({ mensaje: 'La edad debe ser un número entre 1 y 120' });
  }

  // Validación: estado_salud solo acepta valores clínicos definidos
  const estadosPermitidos = ['estable', 'lesionado', 'grave', 'desconocido'];
  if (!estadosPermitidos.includes(estado_salud)) {
    return res.status(400).json({ mensaje: 'estado_salud debe ser: estable, lesionado, grave o desconocido' });
  }

  Victimas.create({ nombre, edad, estado_salud, ubicacion_detectada, mision_id }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Víctima registrada correctamente', id: result.insertId });
  });
};

// PUT /api/victimas/:id — actualiza los datos de una víctima
const update = (req, res) => {
  const { nombre, edad, estado_salud, ubicacion_detectada, mision_id } = req.body;

  if (!nombre || !edad || !estado_salud || !ubicacion_detectada || !mision_id) {
    return res.status(400).json({ mensaje: 'Nombre, edad, estado_salud, ubicacion_detectada y mision_id son obligatorios' });
  }

  if (isNaN(edad) || edad <= 0 || edad > 120) {
    return res.status(400).json({ mensaje: 'La edad debe ser un número entre 1 y 120' });
  }

  const estadosPermitidos = ['estable', 'lesionado', 'grave', 'desconocido'];
  if (!estadosPermitidos.includes(estado_salud)) {
    return res.status(400).json({ mensaje: 'estado_salud debe ser: estable, lesionado, grave o desconocido' });
  }

  Victimas.update(req.params.id, { nombre, edad, estado_salud, ubicacion_detectada, mision_id }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Víctima no encontrada' });
    res.status(200).json({ mensaje: 'Víctima actualizada correctamente' });
  });
};

// DELETE /api/victimas/:id — elimina el registro de una víctima
const deleteVictima = (req, res) => {
  Victimas.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Víctima no encontrada' });
    res.status(200).json({ mensaje: 'Víctima eliminada correctamente' });
  });
};

// GET /api/victimas/salud/:estado — ENDPOINT EXTRA: víctimas filtradas por estado de salud
const getByEstadoSalud = (req, res) => {
  const estadosPermitidos = ['estable', 'lesionado', 'grave', 'desconocido'];
  if (!estadosPermitidos.includes(req.params.estado)) {
    return res.status(400).json({ mensaje: 'Estado inválido. Usa: estable, lesionado, grave o desconocido' });
  }
  Victimas.getByEstadoSalud(req.params.estado, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { getAll, getById, create, update, delete: deleteVictima, getByEstadoSalud };
