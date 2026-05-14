const db = require('../config/db');

const Reportes = {

  // Obtiene todos los reportes generados por el sistema HOUND
  getAll: (callback) => {
    db.query('SELECT * FROM reportes ORDER BY fecha_generacion DESC', callback);
  },

  // Busca un reporte específico por su ID
  getById: (id, callback) => {
    db.query('SELECT * FROM reportes WHERE id = ?', [id], callback);
  },

  // Registra un nuevo reporte de hallazgos tras una misión
  create: (data, callback) => {
    db.query('INSERT INTO reportes SET ?', [data], callback);
  },

  // Actualiza el contenido o prioridad de un reporte existente
  update: (id, data, callback) => {
    db.query('UPDATE reportes SET ? WHERE id = ?', [data, id], callback);
  },

  // Elimina un reporte del sistema
  delete: (id, callback) => {
    db.query('DELETE FROM reportes WHERE id = ?', [id], callback);
  },

  // ENDPOINT EXTRA: filtra reportes por nivel de prioridad para atención inmediata
  getByPrioridad: (prioridad, callback) => {
    db.query('SELECT * FROM reportes WHERE prioridad = ? ORDER BY fecha_generacion DESC', [prioridad], callback);
  }

};

module.exports = Reportes;
