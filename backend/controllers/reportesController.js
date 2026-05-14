const Reportes = require('../models/reportesModel');

// GET /api/reportes — lista todos los reportes del sistema
const getAll = (req, res) => {
  Reportes.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET /api/reportes/:id — devuelve un reporte por su ID
const getById = (req, res) => {
  Reportes.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ mensaje: 'Reporte no encontrado' });
    res.status(200).json(results[0]);
  });
};

// POST /api/reportes — genera un nuevo reporte tras una misión
const create = (req, res) => {
  const { titulo, fecha_generacion, resumen, prioridad, mision_id } = req.body;

  // Validación: todos los campos son necesarios para documentar el hallazgo
  if (!titulo || !fecha_generacion || !resumen || !prioridad || !mision_id) {
    return res.status(400).json({ mensaje: 'Titulo, fecha_generacion, resumen, prioridad y mision_id son obligatorios' });
  }

  // Validación: prioridad solo acepta niveles de urgencia definidos en HOUND
  const prioridadesPermitidas = ['baja', 'media', 'alta', 'critica'];
  if (!prioridadesPermitidas.includes(prioridad)) {
    return res.status(400).json({ mensaje: 'prioridad debe ser: baja, media, alta o critica' });
  }

  // Validación: el resumen debe tener contenido mínimo descriptivo
  if (resumen.trim().length < 10) {
    return res.status(400).json({ mensaje: 'El resumen debe tener al menos 10 caracteres' });
  }

  // Validación: el título debe ser descriptivo, no genérico
  if (titulo.trim().length < 5) {
    return res.status(400).json({ mensaje: 'El título debe tener al menos 5 caracteres' });
  }

  Reportes.create({ titulo, fecha_generacion, resumen, prioridad, mision_id }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Reporte creado correctamente', id: result.insertId });
  });
};

// PUT /api/reportes/:id — actualiza un reporte existente
const update = (req, res) => {
  const { titulo, fecha_generacion, resumen, prioridad, mision_id } = req.body;

  if (!titulo || !fecha_generacion || !resumen || !prioridad || !mision_id) {
    return res.status(400).json({ mensaje: 'Titulo, fecha_generacion, resumen, prioridad y mision_id son obligatorios' });
  }

  const prioridadesPermitidas = ['baja', 'media', 'alta', 'critica'];
  if (!prioridadesPermitidas.includes(prioridad)) {
    return res.status(400).json({ mensaje: 'prioridad debe ser: baja, media, alta o critica' });
  }

  if (resumen.trim().length < 10) {
    return res.status(400).json({ mensaje: 'El resumen debe tener al menos 10 caracteres' });
  }

  Reportes.update(req.params.id, { titulo, fecha_generacion, resumen, prioridad, mision_id }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Reporte no encontrado' });
    res.status(200).json({ mensaje: 'Reporte actualizado correctamente' });
  });
};

// DELETE /api/reportes/:id — elimina un reporte del sistema
const deleteReporte = (req, res) => {
  Reportes.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Reporte no encontrado' });
    res.status(200).json({ mensaje: 'Reporte eliminado correctamente' });
  });
};

// GET /api/reportes/prioridad/:prioridad — ENDPOINT EXTRA: reportes por nivel de urgencia
const getByPrioridad = (req, res) => {
  const prioridadesPermitidas = ['baja', 'media', 'alta', 'critica'];
  if (!prioridadesPermitidas.includes(req.params.prioridad)) {
    return res.status(400).json({ mensaje: 'Prioridad inválida. Usa: baja, media, alta o critica' });
  }
  Reportes.getByPrioridad(req.params.prioridad, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { getAll, getById, create, update, delete: deleteReporte, getByPrioridad };
