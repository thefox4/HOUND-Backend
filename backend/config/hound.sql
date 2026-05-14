CREATE DATABASE IF NOT EXISTS hound_db;
USE hound_db;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE zonas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo_terreno VARCHAR(50) NOT NULL,
    nivel_riesgo ENUM('bajo','medio','alto') NOT NULL,
    coordenadas VARCHAR(150) NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO zonas (nombre, tipo_terreno, nivel_riesgo, coordenadas, descripcion) VALUES
('Colonia Centro Norte', 'urbano', 'medio', '22.1565,-100.9855', 'Zona con calles bloqueadas por escombros'),
('Cerro La Cruz', 'montañoso', 'alto', '22.1401,-100.9702', 'Deslizamiento de tierra y rocas'),
('Río Santiago', 'inundable', 'alto', '22.1498,-101.0020', 'Área con riesgo por acumulación de agua'),
('Parque Industrial Este', 'industrial', 'medio', '22.1702,-100.9451', 'Naves afectadas por colapso parcial'),
('Fraccionamiento Los Pinos', 'residencial', 'bajo', '22.1622,-100.9908', 'Zona habitacional con acceso limitado');

CREATE TABLE sensores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    estado ENUM('activo','mantenimiento','inactivo') NOT NULL,
    alcance_metros INT NOT NULL,
    precision_dato VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO sensores (nombre, tipo, estado, alcance_metros, precision_dato) VALUES
('Camara Termica FLIR C5', 'termico', 'activo', 80, '±0.5 °C'),
('Sensor de Gas MQ-2', 'gas', 'activo', 20, '±3 %'),
('Modulo GPS NEO-6M', 'gps', 'activo', 5000, '±2.5 m'),
('Lidar Mini X2', 'distancia', 'mantenimiento', 120, '±1 cm'),
('Microfono Direccional SRX', 'audio', 'activo', 50, '±2 dB');

CREATE TABLE misiones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    fecha DATE NOT NULL,
    estado ENUM('planeada','en_progreso','completada','cancelada') NOT NULL,
    zona_id INT NOT NULL,
    objetivo TEXT NOT NULL,
    FOREIGN KEY (zona_id) REFERENCES zonas(id)
);

INSERT INTO misiones (codigo, nombre, fecha, estado, zona_id, objetivo) VALUES
('MIS-001', 'Busqueda en Centro Norte', '2026-05-01', 'completada', 1, 'Detectar rutas seguras y posibles sobrevivientes'),
('MIS-002', 'Reconocimiento Cerro La Cruz', '2026-05-03', 'en_progreso', 2, 'Analizar estabilidad del terreno y presencia humana'),
('MIS-003', 'Monitoreo Rio Santiago', '2026-05-04', 'planeada', 3, 'Detectar zonas con inundacion critica'),
('MIS-004', 'Inspeccion Parque Industrial', '2026-05-06', 'planeada', 4, 'Verificar accesos y estructuras colapsadas'),
('MIS-005', 'Barrido Los Pinos', '2026-05-08', 'cancelada', 5, 'Evaluar viviendas con reporte de personas atrapadas');

CREATE TABLE victimas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    edad INT NOT NULL,
    estado_salud ENUM('estable','lesionado','grave','desconocido') NOT NULL,
    ubicacion_detectada VARCHAR(150) NOT NULL,
    mision_id INT NOT NULL,
    FOREIGN KEY (mision_id) REFERENCES misiones(id)
);

INSERT INTO victimas (nombre, edad, estado_salud, ubicacion_detectada, mision_id) VALUES
('Carlos Mendez', 34, 'lesionado', 'Edificio 2, calle norte', 1),
('Ana Torres', 12, 'estable', 'Zona de refugio improvisado', 1),
('Luis Ramirez', 58, 'grave', 'Ladera este del cerro', 2),
('Marta Delgado', 43, 'desconocido', 'Cercanias del rio', 3),
('Jorge Salinas', 29, 'estable', 'Bodega 4 del parque industrial', 4);

CREATE TABLE reportes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    fecha_generacion DATETIME NOT NULL,
    resumen TEXT NOT NULL,
    prioridad ENUM('baja','media','alta','critica') NOT NULL,
    mision_id INT NOT NULL,
    FOREIGN KEY (mision_id) REFERENCES misiones(id)
);

INSERT INTO reportes (titulo, fecha_generacion, resumen, prioridad, mision_id) VALUES
('Reporte termico Centro Norte', '2026-05-01 10:30:00', 'Se detectaron dos firmas termicas con movimiento.', 'alta', 1),
('Evaluacion del Cerro La Cruz', '2026-05-03 14:15:00', 'Se identificaron zonas de derrumbe con alto riesgo.', 'critica', 2),
('Analisis del Rio Santiago', '2026-05-04 09:00:00', 'Nivel de agua en aumento, acceso restringido.', 'alta', 3),
('Inspeccion Parque Industrial', '2026-05-06 16:40:00', 'Se localizaron rutas parciales de ingreso.', 'media', 4),
('Barrido residencial Los Pinos', '2026-05-08 11:20:00', 'No se completo la mision por falla mecanica.', 'baja', 5);