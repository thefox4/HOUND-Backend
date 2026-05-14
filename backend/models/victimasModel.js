const db = require('../config/db');

const Victimas = {

  // Obtiene todas las víctimas detectadas por el dron HOUND
  getAll: (callback) => {
    db.query('SELECT * FROM victimas ORDER BY estado_salud ASC', callback);
  },

  // Busca una víctima específica por su ID
  getById: (id, callback) => {
    db.query('SELECT * FROM victimas WHERE id = ?', [id], callback);
  },

  // Registra una nueva víctima detectada durante una misión
  create: (data, callback) => {
    db.query('INSERT INTO victimas SET ?', [data], callback);
  },

  // Actualiza el estado o ubicación de una víctima detectada
  update: (id, data, callback) => {
    db.query('UPDATE victimas SET ? WHERE id = ?', [data, id], callback);
  },

  // Elimina el registro de una víctima del sistema
  delete: (id, callback) => {
    db.query('DELETE FROM victimas WHERE id = ?', [id], callback);
  },

  // ENDPOINT EXTRA: filtra víctimas por estado de salud para priorizar rescate
  getByEstadoSalud: (estado_salud, callback) => {
    db.query('SELECT * FROM victimas WHERE estado_salud = ?', [estado_salud], callback);
  }

};

module.exports = Victimas;
