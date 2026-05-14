const Zonas = require('../models/zonasModel');

// GET /api/zonas — devuelve todas las zonas registradas
const getAll = (req, res) => {
  Zonas.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET /api/zonas/:id — devuelve una zona específica por ID
const getById = (req, res) => {
  Zonas.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.status(200).json(results[0]);
  });
};

// POST /api/zonas — registra una nueva zona de operación
const create = (req, res) => {
  const { nombre, tipo_terreno, nivel_riesgo, coordenadas, descripcion } = req.body;

  // Validación: campos obligatorios del negocio
  if (!nombre || !tipo_terreno || !nivel_riesgo || !coordenadas) {
    return res.status(400).json({ mensaje: 'Nombre, tipo_terreno, nivel_riesgo y coordenadas son obligatorios' });
  }

  // Validación: nivel_riesgo solo acepta valores definidos del sistema
  const nivelesPermitidos = ['bajo', 'medio', 'alto'];
  if (!nivelesPermitidos.includes(nivel_riesgo)) {
    return res.status(400).json({ mensaje: 'nivel_riesgo debe ser: bajo, medio o alto' });
  }

  Zonas.create({ nombre, tipo_terreno, nivel_riesgo, coordenadas, descripcion }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Zona registrada correctamente', id: result.insertId });
  });
};

// PUT /api/zonas/:id — actualiza los datos de una zona existente
const update = (req, res) => {
  const { nombre, tipo_terreno, nivel_riesgo, coordenadas, descripcion } = req.body;

  if (!nombre || !tipo_terreno || !nivel_riesgo || !coordenadas) {
    return res.status(400).json({ mensaje: 'Nombre, tipo_terreno, nivel_riesgo y coordenadas son obligatorios' });
  }

  Zonas.update(req.params.id, { nombre, tipo_terreno, nivel_riesgo, coordenadas, descripcion }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.status(200).json({ mensaje: 'Zona actualizada correctamente' });
  });
};

// DELETE /api/zonas/:id — elimina una zona del sistema
const deleteZona = (req, res) => {
  Zonas.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.status(200).json({ mensaje: 'Zona eliminada correctamente' });
  });
};

// GET /api/zonas/riesgo/:nivel — ENDPOINT EXTRA: zonas por nivel de riesgo
const getByNivelRiesgo = (req, res) => {
  const nivelesPermitidos = ['bajo', 'medio', 'alto'];
  if (!nivelesPermitidos.includes(req.params.nivel)) {
    return res.status(400).json({ mensaje: 'Nivel de riesgo inválido. Usa: bajo, medio o alto' });
  }
  Zonas.getByNivelRiesgo(req.params.nivel, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { getAll, getById, create, update, delete: deleteZona, getByNivelRiesgo };