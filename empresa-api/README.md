# API de Gestión de Empleados - Strapi

API REST desarrollada con Strapi para gestionar los trabajadores de una empresa.

## 📋 Descripción

Esta API permite gestionar los usuarios/trabajadores de una empresa, donde cada trabajador tiene:
- **Nombre**: Nombre del trabajador
- **Apellidos**: Apellidos del trabajador
- **Edad**: Edad del trabajador (18-100 años)
- **Cargo**: Puesto en la empresa (Informático, Jefe de Recursos Humanos, o Trabajador)
- **Años de Experiencia**: Años de experiencia laboral

## 🔐 Sistema de Permisos

El sistema implementa tres roles con diferentes niveles de acceso:

### 1. Informático
- **Permisos**: Control total sobre el sistema
- **Acciones permitidas**: Crear, Leer, Editar, Eliminar trabajadores

### 2. Jefe de Recursos Humanos
- **Permisos**: Gestión completa de trabajadores
- **Acciones permitidas**: Crear, Leer, Editar, Eliminar trabajadores

### 3. Trabajador
- **Permisos**: Solo lectura
- **Acciones permitidas**: Leer el listado de trabajadores

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno (opcional, hay valores por defecto en `.env`):
```bash
cp .env.example .env
```

3. Construir el proyecto:
```bash
npm run build
```

4. Iniciar el servidor en modo desarrollo:
```bash
npm run develop
```

5. Iniciar el servidor en modo producción:
```bash
npm run start
```

## 📝 Configuración Inicial

### 1. Crear el primer usuario administrador

Al iniciar la aplicación por primera vez, accede a:
```
http://localhost:1337/admin
```

Crea tu cuenta de administrador con:
- Email
- Contraseña
- Nombre

### 2. Los roles se crean automáticamente

Al iniciar la aplicación, se crean automáticamente tres roles:
- Informático
- Jefe de Recursos Humanos
- Trabajador

Cada rol tiene sus permisos preconfigurados según lo especificado.

## 🔑 Uso de la API

### Autenticación

1. **Registrar un nuevo usuario**:
```bash
POST http://localhost:1337/api/auth/local/register
Content-Type: application/json

{
  "username": "juan_perez",
  "email": "juan@empresa.com",
  "password": "password123"
}
```

2. **Iniciar sesión**:
```bash
POST http://localhost:1337/api/auth/local
Content-Type: application/json

{
  "identifier": "juan@empresa.com",
  "password": "password123"
}
```

Respuesta:
```json
{
  "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "juan_perez",
    "email": "juan@empresa.com"
  }
}
```

### Asignar rol a un usuario

Desde el panel de administración:
1. Ve a "Settings" > "Users & Permissions plugin" > "Roles"
2. Selecciona un rol (Informático, Jefe de Recursos Humanos, o Trabajador)
3. En la sección "Users in this role", asigna usuarios

### Endpoints de Trabajadores

**Nota**: Todos los endpoints requieren autenticación. Incluye el token JWT en el header:
```
Authorization: Bearer <tu-token-jwt>
```

#### 1. Listar todos los trabajadores (Disponible para todos los roles)
```bash
GET http://localhost:1337/api/trabajadores
Authorization: Bearer <token>
```

#### 2. Obtener un trabajador específico (Disponible para todos los roles)
```bash
GET http://localhost:1337/api/trabajadores/:id
Authorization: Bearer <token>
```

#### 3. Crear un trabajador (Solo Informático y Jefe de RRHH)
```bash
POST http://localhost:1337/api/trabajadores
Authorization: Bearer <token>
Content-Type: application/json

{
  "data": {
    "nombre": "Juan",
    "apellidos": "Pérez García",
    "edad": 35,
    "cargo": "Trabajador",
    "anosExperiencia": 10
  }
}
```

#### 4. Actualizar un trabajador (Solo Informático y Jefe de RRHH)
```bash
PUT http://localhost:1337/api/trabajadores/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "data": {
    "edad": 36,
    "anosExperiencia": 11
  }
}
```

#### 5. Eliminar un trabajador (Solo Informático y Jefe de RRHH)
```bash
DELETE http://localhost:1337/api/trabajadores/:id
Authorization: Bearer <token>
```

## 🗂️ Estructura del Proyecto

```
empresa-api/
├── config/                 # Configuración de la aplicación
│   ├── admin.js           # Configuración del panel de administración
│   ├── database.js        # Configuración de la base de datos
│   └── server.js          # Configuración del servidor
├── database/              # Base de datos SQLite
├── public/                # Archivos públicos
├── src/
│   ├── api/               # APIs personalizadas
│   │   └── trabajador/    # API de trabajadores
│   │       ├── content-types/
│   │       │   └── trabajador/
│   │       │       └── schema.json
│   │       ├── controllers/
│   │       ├── routes/
│   │       └── services/
│   └── index.js           # Bootstrap de la aplicación
├── .env                   # Variables de entorno
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Tecnologías Utilizadas

- **Strapi v5.28.0**: Framework para crear APIs REST
- **SQLite**: Base de datos (better-sqlite3)
- **Node.js**: Runtime de JavaScript

## 📌 Notas Importantes

1. Los roles se configuran automáticamente al iniciar la aplicación
2. El administrador del panel de Strapi tiene control total sobre todo
3. Los roles (Informático, Jefe de RRHH, Trabajador) son para usuarios de la API
4. El campo "cargo" en el modelo Trabajador es solo informativo y no afecta los permisos
5. Los permisos se asignan basándose en el rol del usuario autenticado

## 🔧 Scripts Disponibles

- `npm run develop`: Inicia el servidor en modo desarrollo con auto-reload
- `npm run start`: Inicia el servidor en modo producción
- `npm run build`: Construye el panel de administración
- `npm run strapi`: Accede a la CLI de Strapi

## 📄 Licencia

MIT
