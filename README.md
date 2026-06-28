## Api de velas de soja, difusores y spray textiles.

API RESTful para la gestión de usuarios, categorías y productos con autenticación mediante JSON Web Tokens (JWT).

##  Características

* **Seguridad:** Autenticación protegida mediante JWT.
* **Arquitectura:** Estructura modular basada en el patrón MVC (Modelo-Vista-Controlador).
* **Gestión:** ABM (Alta, Baja y Modificación) de Usuarios, Categorías y Productos.
* **Validación:** Middleware para asegurar la integridad de los datos en las peticiones.

## 🛠 Tecnologías Utilizadas

* [Node.js](https://nodejs.org/)
* [Express](https://expressjs.com/)
* [JSON Web Token (JWT)](https://jwt.io/)
* [Dotenv](https://www.npmjs.com/package/dotenv)
* [Firebase] (Base de datos)
* ES Modules

## Instalar dependencias

```
npm install
```

* Configurar el archivo .env

```
VITE_FIREBASE_API_KEY 
VITE_FIREBASE_AUTH_DOMAIN 
VITE_FIREBASE_PROJECTID 
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID 
JWT_SECRET

```

* Levantar el proyecto

```
npm run dev
```
## Para el Login

* **Sistema de Autenticación y Seguridad**: Este proyecto utiliza JWT (JSON Web Tokens) para gestionar las sesiones de los usuarios. El flujo de autenticación asegura que solo los usuarios autorizados puedan realizar operaciones críticas (como crear, editar o eliminar productos).

* **El Ciclo de Autenticación**:
1. Credenciales: El usuario envía su email y password a la ruta POST /api/auth/login.
{
  "email": "ana@example.com",
    "password": "password1",
}

2. Validación: El servidor busca al usuario en la base de datos a través del modelo userModels.js.

3. Generación del Token: Si las credenciales son correctas, el servidor firma un token usando una JWT_SECRET (variable de entorno) con una duración de 1 hora.

4. Entrega: El servidor responde con el token al cliente.

* **Protección de Rutas (Middleware)**
Para garantizar la seguridad, he implementado un middleware llamado authenticate:

1. Interceptación: Antes de ejecutar cualquier controlador protegido, el middleware verifica la existencia del header Authorization: Bearer <TOKEN>.

2. Verificación: Utiliza jsonwebtoken.verify() para asegurar que el token sea auténtico y no haya expirado.

3. Inyección: Si el token es válido, se inyecta la información del usuario en el objeto req.user, permitiendo que las rutas posteriores sepan quién está realizando la acción.


* **Uso de Modelos**: He separado la lógica de acceso a datos (userModels.js) del controlador, lo que permite que el sistema sea escalable; actualmente trabaja con un arreglo en memoria, pero está diseñado para migrar fácilmente a Firebase/Firestore.

* **Manejo de Errores**: Se utilizan códigos de estado HTTP estándar (401 Unauthorized para credenciales inválidas y 403 Forbidden para tokens ausentes o inválidos) para una comunicación clara con el frontend.


## Deploy

- [Link](https://proyecto-node-ttech.vercel.app/)

Proyecto desarrollado con fines académicos.