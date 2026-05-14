const express    = require('express');
const cors       = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const zonasRoutes    = require('./routes/zonas');
const sensoresRoutes = require('./routes/sensores');
const misionesRoutes = require('./routes/misiones');
const victimasRoutes = require('./routes/victimas');
const reportesRoutes = require('./routes/reportes');

app.use('/api/zonas',    zonasRoutes);
app.use('/api/sensores', sensoresRoutes);
app.use('/api/misiones', misionesRoutes);
app.use('/api/victimas', victimasRoutes);
app.use('/api/reportes', reportesRoutes);

const db             = require('./config/db');
const verificarToken = require('./middlewares/authMiddleware');

app.get('/api/inicio', verificarToken, (req, res) => {

  db.query('SELECT COUNT(*) AS total_misiones FROM misiones', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(200).json({
      sistema: 'HOUND — Dron Terrestre de Reconocimiento y Rescate',
      bienvenida: `Bienvenido, ${req.usuario.nombre}`,
      fecha_hora_servidor: new Date().toISOString(),
      modulos: [
        'Zonas    — Áreas geográficas escaneadas por el dron',
        'Sensores — Equipos de detección montados en HOUND',
        'Misiones — Operaciones de reconocimiento y rescate',
        'Víctimas — Personas detectadas durante las misiones',
        'Reportes — Informes de hallazgos por misión'
      ],
      estadisticas: {
        total_misiones: results[0].total_misiones
      }
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor HOUND corriendo en http://localhost:${PORT}`);
});
