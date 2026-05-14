const db = require('../config/db');

const Misiones = {

  // Obtiene todas las misiones registradas en el sistema HOUND
  getAll: (callback) => {
    db.query('SELECT * FROM misiones ORDER BY fecha DESC', callback);
  },

  // Busca una misión específica por su ID
  getById: (id, callback) => {
    db.query('SELECT * FROM misiones WHERE id = ?', [id], callback);
  },

  // Registra una nueva misión de reconocimiento o rescate
  create: (data, callback) => {
    db.query('INSERT INTO misiones SET ?', [data], callback);
  },

  // Actualiza los datos de una misión existente
  update: (id, data, callback) => {
    db.query('UPDATE misiones SET ? WHERE id = ?', [data, id], callback);
  },

  // Elimina una misión del sistema (solo permitido si está cancelada)
  delete: (id, callback) => {
    db.query('DELETE FROM misiones WHERE id = ?', [id], callback);
  },

  // ENDPOINT EXTRA: filtra misiones por estado operativo
  getByEstado: (estado, callback) => {
    db.query('SELECT * FROM misiones WHERE estado = ?', [estado], callback);
  },

  // Verifica si ya existe una misión con ese código único
  findByCodigo: (codigo, callback) => {
    db.query('SELECT * FROM misiones WHERE codigo = ?', [codigo], callback);
  }

};

module.exports = Misiones;
