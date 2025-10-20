# 🚀 Inicio Rápido - API de Gestión de Empleados

## Paso 1: Instalar dependencias
```bash
cd empresa-api
npm install
```

## Paso 2: Iniciar la aplicación
```bash
npm run develop
```

La aplicación se iniciará en:
- **API REST**: http://localhost:1337
- **Panel Admin**: http://localhost:1337/admin

## Paso 3: Crear usuario administrador
1. Abre http://localhost:1337/admin en tu navegador
2. Completa el formulario de registro:
   - Nombre
   - Email
   - Contraseña (mínimo 8 caracteres)

## Paso 4: Crear usuarios de prueba

### Opción A: Desde el Panel de Administración
1. Ve a **Settings** → **Users & Permissions** → **Users**
2. Haz clic en **Add new user**
3. Crea tres usuarios:

**Usuario Informático:**
- Username: `informatico`
- Email: `informatico@empresa.com`
- Password: `Test1234!`
- Confirmed: ✅
- Role: **Informático**

**Usuario Jefe de RRHH:**
- Username: `rrhh`
- Email: `rrhh@empresa.com`
- Password: `Test1234!`
- Confirmed: ✅
- Role: **Jefe de Recursos Humanos**

**Usuario Trabajador:**
- Username: `trabajador`
- Email: `trabajador@empresa.com`
- Password: `Test1234!`
- Confirmed: ✅
- Role: **Trabajador**

### Opción B: Mediante registro por API
```bash
# Registrar usuario informático
curl -X POST http://localhost:1337/api/auth/local/register \
  -H 'Content-Type: application/json' \
  -d '{
    "username": "informatico",
    "email": "informatico@empresa.com",
    "password": "Test1234!"
  }'
```
Luego, desde el panel admin, cambia su rol a "Informático".

## Paso 5: Probar la API

### 1. Autenticarse
```bash
curl -X POST http://localhost:1337/api/auth/local \
  -H 'Content-Type: application/json' \
  -d '{
    "identifier": "informatico@empresa.com",
    "password": "Test1234!"
  }'
```

**Copia el token JWT de la respuesta.**

### 2. Crear un trabajador
```bash
TOKEN="tu-token-aqui"

curl -X POST http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN" \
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

### 3. Listar trabajadores
```bash
curl -X GET http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN"
```

## ✅ ¡Listo!

Tu API está funcionando. Para más ejemplos, consulta:
- **README.md**: Documentación completa
- **ejemplos-api.md**: Ejemplos detallados de uso

## 🔑 Recordatorio de Permisos

| Rol | Listar | Ver | Crear | Editar | Eliminar |
|-----|--------|-----|-------|--------|----------|
| Informático | ✅ | ✅ | ✅ | ✅ | ✅ |
| Jefe de RRHH | ✅ | ✅ | ✅ | ✅ | ✅ |
| Trabajador | ✅ | ✅ | ❌ | ❌ | ❌ |

## 📚 Documentación adicional
- [Strapi Documentation](https://docs.strapi.io)
- [API Reference](https://docs.strapi.io/dev-docs/api/rest)
