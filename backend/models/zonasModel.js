const db = require('../config/db');

const Zonas = {

  // Obtiene todas las zonas registradas en el sistema
  getAll: (callback) => {
    db.query('SELECT * FROM zonas ORDER BY nivel_riesgo DESC', callback);
  },

  // Busca una zona específica por su ID
  getById: (id, callback) => {
    db.query('SELECT * FROM zonas WHERE id = ?', [id], callback);
  },

  // Registra una nueva zona de operación en la base de datos
  create: (data, callback) => {
    db.query('INSERT INTO zonas SET ?', [data], callback);
  },

  // Actualiza los datos de una zona existente
  update: (id, data, callback) => {
    db.query('UPDATE zonas SET ? WHERE id = ?', [data, id], callback);
  },

  // Elimina una zona del sistema
  delete: (id, callback) => {
    db.query('DELETE FROM zonas WHERE id = ?', [id], callback);
  },

  // ENDPOINT EXTRA: filtra zonas por nivel de riesgo (bajo/medio/alto)
  getByNivelRiesgo: (nivel_riesgo, callback) => {
    db.query('SELECT * FROM zonas WHERE nivel_riesgo = ?', [nivel_riesgo], callback);
  }

};

module.exports = Zonas;