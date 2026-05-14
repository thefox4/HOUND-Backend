# PROYECTO HOUND

VEHICULO TERRESTRE NO TRIPULADO

---

## Integrantes

- Gael Arath Hernandez Aguado
- Juan Carlos Rubio Moreno

---

## Módulos del Sistema

| # | Módulo | Descripción |
|---|--------|-------------|
| 1 | **Misiones** | Gestión de misiones de rescate activas |
| 2 | **Víctimas** | Registro y seguimiento de víctimas por estado de salud |
| 3 | **Reportes** | Generación de reportes por prioridad y misión |
| 4 | **Rescatistas** | Administración del personal de rescate |
| 5 | **Recursos** | Control de equipos y materiales disponibles |

---

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus datos de BD

# 3. Importar la base de datos
mysql -u root -p < script.sql

# 4. Iniciar el servidor
node server.js
```

---

## Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/auth/registro | Registrar nuevo usuario |
| POST | /api/auth/login | Iniciar sesión y obtener token JWT |

---

## Endpoints

### Inicio
| Método | Endpoint | Auth |
|--------|----------|------|
| GET | /api/inicio | si |

### Víctimas
| Método | Endpoint | Auth |
|--------|----------|------|
| GET | /api/victimas | no |
| GET | /api/victimas/:id | no |
| GET | /api/victimas/salud/:estado | no |
| POST | /api/victimas | si |
| PUT | /api/victimas/:id | si |
| DELETE | /api/victimas/:id | si |

### Reportes
| Método | Endpoint | Auth |
|--------|----------|------|
| GET | /api/reportes | no |
| GET | /api/reportes/:id | no |
| GET | /api/reportes/prioridad/:nivel | no |
| POST | /api/reportes | si |
| PUT | /api/reportes/:id | si |
| DELETE | /api/reportes/:id | si |

---

## Tecnologías Utilizadas

- Node.js + Express
- MySQL
- JWT (jsonwebtoken)
- bcryptjs
- dotenv