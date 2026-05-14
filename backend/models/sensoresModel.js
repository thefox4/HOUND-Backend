const db = require('../config/db');

const Sensores = {

  // Obtiene todos los sensores registrados en el dron
  getAll: (callback) => {
    db.query('SELECT * FROM sensores ORDER BY tipo ASC', callback);
  },

  // Busca un sensor específico por su ID
  getById: (id, callback) => {
    db.query('SELECT * FROM sensores WHERE id = ?', [id], callback);
  },

  // Registra un nuevo sensor en el sistema HOUND
  create: (data, callback) => {
    db.query('INSERT INTO sensores SET ?', [data], callback);
  },

  // Actualiza los datos de un sensor existente
  update: (id, data, callback) => {
    db.query('UPDATE sensores SET ? WHERE id = ?', [data, id], callback);
  },

  // Elimina un sensor del sistema
  delete: (id, callback) => {
    db.query('DELETE FROM sensores WHERE id = ?', [id], callback);
  },

  // ENDPOINT EXTRA: trae solo los sensores con estado 'activo' listos para operar
  getActivos: (callback) => {
    db.query("SELECT * FROM sensores WHERE estado = 'activo'", callback);
  }

};

module.exports = Sensores;
