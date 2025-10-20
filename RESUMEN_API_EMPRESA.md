# 🚀 API de Gestión de Empleados - Resumen del Proyecto

## ✅ ¡Proyecto Completado!

Se ha creado exitosamente una **API REST con Strapi** para gestionar los trabajadores de una empresa con un completo sistema de permisos basado en roles.

## 📍 Ubicación del Proyecto

```
/workspace/empresa-api/
```

## 🎯 Lo que se ha creado

### 1. Modelo de Datos: Trabajador
Cada trabajador tiene:
- **Nombre** (obligatorio)
- **Apellidos** (obligatorio)
- **Edad** (18-100 años, obligatorio)
- **Cargo** (Informático / Jefe de Recursos Humanos / Trabajador, obligatorio)
- **Años de Experiencia** (mínimo 0, obligatorio)

### 2. Sistema de Roles y Permisos

| Rol | Permisos |
|-----|----------|
| **Informático** | Control total (crear, leer, editar, eliminar) |
| **Jefe de Recursos Humanos** | Control total (crear, leer, editar, eliminar) |
| **Trabajador** | Solo lectura (ver listado de trabajadores) |

### 3. API REST Completa

```
POST   /api/auth/local              - Login
GET    /api/trabajadores            - Listar todos
GET    /api/trabajadores/:id        - Ver detalle de uno
POST   /api/trabajadores            - Crear nuevo (solo Informático y Jefe RRHH)
PUT    /api/trabajadores/:id        - Actualizar (solo Informático y Jefe RRHH)
DELETE /api/trabajadores/:id        - Eliminar (solo Informático y Jefe RRHH)
```

## 🚀 Cómo Iniciar

```bash
# 1. Ir al directorio del proyecto
cd empresa-api

# 2. Instalar dependencias (si no están instaladas)
npm install

# 3. Iniciar en modo desarrollo
npm run develop
```

El servidor se iniciará en:
- **API**: http://localhost:1337
- **Panel de Administración**: http://localhost:1337/admin

## 📋 Primeros Pasos

### Paso 1: Crear Administrador
Al acceder por primera vez a http://localhost:1337/admin, crea tu cuenta de administrador.

### Paso 2: Crear Usuarios de Prueba
Desde el panel admin, ve a **Settings → Users** y crea usuarios con diferentes roles:
- Usuario con rol "Informático"
- Usuario con rol "Jefe de Recursos Humanos"  
- Usuario con rol "Trabajador"

### Paso 3: Probar la API

**Login:**
```bash
curl -X POST http://localhost:1337/api/auth/local \
  -H 'Content-Type: application/json' \
  -d '{
    "identifier": "tu-email@empresa.com",
    "password": "tu-password"
  }'
```

**Crear trabajador (requiere rol Informático o Jefe RRHH):**
```bash
curl -X POST http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer TU-TOKEN-JWT" \
  -H 'Content-Type: application/json' \
  -d '{
    "data": {
      "nombre": "Juan",
      "apellidos": "Pérez García",
      "edad": 30,
      "cargo": "Trabajador",
      "anosExperiencia": 5
    }
  }'
```

**Listar trabajadores (todos los roles):**
```bash
curl -X GET http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer TU-TOKEN-JWT"
```

## 📚 Documentación Disponible

En el directorio `empresa-api/` encontrarás:

1. **README.md** - Documentación completa del proyecto
2. **INICIO_RAPIDO.md** - Guía de inicio paso a paso
3. **ejemplos-api.md** - Ejemplos detallados con curl, Postman y JavaScript
4. **PROYECTO_COMPLETADO.md** - Resumen técnico del proyecto

## 🔧 Tecnologías

- **Strapi v5.28.0** - Framework headless CMS
- **SQLite** - Base de datos embebida
- **Node.js v22.20.0**
- **JWT** - Autenticación

## ⚙️ Características Principales

✅ Sistema de autenticación JWT  
✅ 3 roles con permisos diferenciados  
✅ Configuración automática de roles al iniciar  
✅ Validaciones de datos  
✅ API RESTful completa  
✅ Panel de administración web  
✅ Base de datos SQLite (no requiere instalación)  
✅ Documentación completa en español

## 🔒 Seguridad

- Autenticación requerida para todas las operaciones
- Contraseñas hasheadas
- Tokens JWT con expiración
- Permisos granulares por rol
- Validaciones en el servidor

## 📊 Estructura del Proyecto

```
empresa-api/
├── config/              # Configuración de Strapi
├── src/
│   ├── api/
│   │   └── trabajador/  # API de trabajadores
│   └── index.js         # Bootstrap (configura roles automáticamente)
├── public/              # Archivos públicos
├── database/            # Migraciones
├── .tmp/                # Base de datos SQLite
├── README.md
├── INICIO_RAPIDO.md
├── ejemplos-api.md
└── package.json
```

## 🎉 ¡Todo Listo!

El proyecto está **100% funcional** y listo para usar. Los roles y permisos se configuran automáticamente al iniciar la aplicación.

Para más información, consulta la documentación dentro del directorio `empresa-api/`.

---

**Fecha de creación**: 2025-10-20  
**Versión de Strapi**: 5.28.0
