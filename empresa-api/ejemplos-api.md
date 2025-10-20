# Ejemplos de Uso de la API

## 1. Configuración Inicial

### Iniciar la aplicación
```bash
cd empresa-api
npm run develop
```

La aplicación estará disponible en:
- **API**: http://localhost:1337
- **Panel de Administración**: http://localhost:1337/admin

## 2. Crear el primer usuario administrador

Al acceder por primera vez a http://localhost:1337/admin, se te pedirá crear un usuario administrador. Este usuario tendrá acceso completo al panel de administración.

## 3. Crear usuarios de prueba desde el panel de administración

1. Ve a **Settings** → **Users & Permissions plugin** → **Users**
2. Crea tres usuarios de prueba:

**Usuario 1 - Informático:**
- Username: `maria_tech`
- Email: `maria@empresa.com`
- Password: `Password123!`
- Role: Informático

**Usuario 2 - Jefe de RRHH:**
- Username: `carlos_rrhh`
- Email: `carlos@empresa.com`
- Password: `Password123!`
- Role: Jefe de Recursos Humanos

**Usuario 3 - Trabajador:**
- Username: `ana_trabajador`
- Email: `ana@empresa.com`
- Password: `Password123!`
- Role: Trabajador

## 4. Ejemplos de peticiones con curl

### A. Autenticación

#### Login como Informático
```bash
curl -X POST http://localhost:1337/api/auth/local \
  -H 'Content-Type: application/json' \
  -d '{
    "identifier": "maria@empresa.com",
    "password": "Password123!"
  }'
```

Respuesta:
```json
{
  "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "maria_tech",
    "email": "maria@empresa.com",
    "provider": "local",
    "confirmed": true,
    "blocked": false
  }
}
```

**Guarda el token JWT para las siguientes peticiones.**

---

### B. Operaciones CRUD (con rol de Informático o Jefe de RRHH)

#### 1. Crear un trabajador
```bash
TOKEN="<tu-jwt-token>"

curl -X POST http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{
    "data": {
      "nombre": "Pedro",
      "apellidos": "González Martínez",
      "edad": 35,
      "cargo": "Trabajador",
      "anosExperiencia": 10
    }
  }'
```

#### 2. Listar todos los trabajadores
```bash
curl -X GET http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN"
```

#### 3. Obtener un trabajador específico
```bash
curl -X GET http://localhost:1337/api/trabajadores/1 \
  -H "Authorization: Bearer $TOKEN"
```

#### 4. Actualizar un trabajador
```bash
curl -X PUT http://localhost:1337/api/trabajadores/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{
    "data": {
      "edad": 36,
      "anosExperiencia": 11
    }
  }'
```

#### 5. Eliminar un trabajador
```bash
curl -X DELETE http://localhost:1337/api/trabajadores/1 \
  -H "Authorization: Bearer $TOKEN"
```

---

### C. Verificar restricciones de permisos

#### Login como Trabajador (solo lectura)
```bash
curl -X POST http://localhost:1337/api/auth/local \
  -H 'Content-Type: application/json' \
  -d '{
    "identifier": "ana@empresa.com",
    "password": "Password123!"
  }'
```

#### Intentar leer (✅ PERMITIDO)
```bash
TOKEN_TRABAJADOR="<token-del-trabajador>"

curl -X GET http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN_TRABAJADOR"
```

#### Intentar crear (❌ PROHIBIDO - devolverá error 403)
```bash
curl -X POST http://localhost:1337/api/trabajadores \
  -H "Authorization: Bearer $TOKEN_TRABAJADOR" \
  -H 'Content-Type: application/json' \
  -d '{
    "data": {
      "nombre": "Nuevo",
      "apellidos": "Trabajador",
      "edad": 25,
      "cargo": "Trabajador",
      "anosExperiencia": 2
    }
  }'
```

Respuesta esperada:
```json
{
  "data": null,
  "error": {
    "status": 403,
    "name": "ForbiddenError",
    "message": "Forbidden"
  }
}
```

---

## 5. Ejemplos con Postman o Insomnia

### Crear una colección con las siguientes peticiones:

1. **Auth - Login Informático**
   - Method: POST
   - URL: `http://localhost:1337/api/auth/local`
   - Body:
     ```json
     {
       "identifier": "maria@empresa.com",
       "password": "Password123!"
     }
     ```

2. **Trabajadores - Listar**
   - Method: GET
   - URL: `http://localhost:1337/api/trabajadores`
   - Headers:
     - `Authorization: Bearer {{jwt}}`

3. **Trabajadores - Crear**
   - Method: POST
   - URL: `http://localhost:1337/api/trabajadores`
   - Headers:
     - `Authorization: Bearer {{jwt}}`
     - `Content-Type: application/json`
   - Body:
     ```json
     {
       "data": {
         "nombre": "Laura",
         "apellidos": "Sánchez López",
         "edad": 28,
         "cargo": "Informático",
         "anosExperiencia": 5
       }
     }
     ```

4. **Trabajadores - Actualizar**
   - Method: PUT
   - URL: `http://localhost:1337/api/trabajadores/1`
   - Headers:
     - `Authorization: Bearer {{jwt}}`
     - `Content-Type: application/json`
   - Body:
     ```json
     {
       "data": {
         "edad": 29
       }
     }
     ```

5. **Trabajadores - Eliminar**
   - Method: DELETE
   - URL: `http://localhost:1337/api/trabajadores/1`
   - Headers:
     - `Authorization: Bearer {{jwt}}`

---

## 6. Valores permitidos para el campo "cargo"

El campo `cargo` solo acepta los siguientes valores:
- `Informático`
- `Jefe de Recursos Humanos`
- `Trabajador`

Si intentas usar otro valor, recibirás un error de validación.

---

## 7. Resumen de Permisos por Rol

| Rol | Listar (GET) | Ver Detalle (GET/:id) | Crear (POST) | Actualizar (PUT) | Eliminar (DELETE) |
|-----|--------------|----------------------|--------------|------------------|-------------------|
| **Informático** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Jefe de RRHH** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Trabajador** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Sin autenticar** | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## 8. Código de ejemplo con JavaScript (Node.js)

```javascript
const axios = require('axios');

const API_URL = 'http://localhost:1337';

// Login
async function login(identifier, password) {
  const response = await axios.post(`${API_URL}/api/auth/local`, {
    identifier,
    password
  });
  return response.data.jwt;
}

// Listar trabajadores
async function listarTrabajadores(token) {
  const response = await axios.get(`${API_URL}/api/trabajadores`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
}

// Crear trabajador
async function crearTrabajador(token, trabajador) {
  const response = await axios.post(
    `${API_URL}/api/trabajadores`,
    { data: trabajador },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  );
  return response.data;
}

// Ejemplo de uso
(async () => {
  try {
    // Login como informático
    const token = await login('maria@empresa.com', 'Password123!');
    console.log('Token:', token);

    // Crear trabajador
    const nuevoTrabajador = {
      nombre: 'Roberto',
      apellidos: 'Fernández Ruiz',
      edad: 32,
      cargo: 'Trabajador',
      anosExperiencia: 8
    };
    
    const creado = await crearTrabajador(token, nuevoTrabajador);
    console.log('Trabajador creado:', creado);

    // Listar trabajadores
    const trabajadores = await listarTrabajadores(token);
    console.log('Trabajadores:', trabajadores);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
})();
```

---

## 9. Estructura de respuesta

### Respuesta exitosa (GET /api/trabajadores)
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "abc123",
      "nombre": "Pedro",
      "apellidos": "González Martínez",
      "edad": 35,
      "cargo": "Trabajador",
      "anosExperiencia": 10,
      "createdAt": "2025-10-20T17:00:00.000Z",
      "updatedAt": "2025-10-20T17:00:00.000Z",
      "publishedAt": null,
      "locale": null
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 1
    }
  }
}
```

### Respuesta de error (403 Forbidden)
```json
{
  "data": null,
  "error": {
    "status": 403,
    "name": "ForbiddenError",
    "message": "Forbidden",
    "details": {}
  }
}
```
