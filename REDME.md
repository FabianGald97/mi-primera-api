# # 📚 Mi primera API con Express.js

## 📖 Descripción de la API RESTfful

Esta es una API RESTful creada con ***Node.js y Express.js** que permite gestionar una lista de tareas mediante operaciones CRUD (leer, crear, actualizar y eliminar tareas)
Los datos se almacenan en un archivo JavaScript (`data.js`) como un array de objetos, sin uso de base de datos.

## 📂 Estructura del proyecto
Nombre de la carpeta **mi-primera-api**
|__ index.js # Servidor principal
├── routes.js # Rutas de la API
├── data.js # Datos (array de tareas)
├── package.json
├── package-lock.json
------------------------------------
## ⚙️ Instalación
1. Clonar el repositorio o descargar el proyecto desde GIt
2. Instalar Framework: Express.js en extenciones y prettier para formatear codigos
3. Abrir la terminal en la carpeta del proyecto Ejemplo **Visual Studio Code**
4. Tener instalado node.js mas reciente y verifica su instalacion en la terminal **cmd** 
--- bash
node -v
npm -v

5. Instalar dependencias:
Abrir terminal en tu editor de codigo fuente y colocar lo siguente:

--- bash
npm install

6. ejecutar el servidor 
--- npm start

🌐 Servidor y validacion en Postman
El servidor se ejecutara en: http://localhost:3000

📌 Endpoints de la API

🔹 1. GET - Obtener todas las tareas
GET http://localhost:3000/tareas

🔹 2. GET - Obtener tarea por ID
GET http://localhost:3000/tareas/1
http://localhost:3000/tareas/2
http://localhost:3000/tareas/3

🔹 3. POST - Crear tarea
POST http://localhost:3000/tareas
📤 Body (JSON)
{
  "titulo": "Nueva tarea",
  "descripcion": "Ejemplo POST",
  "completada": false
}

🔹 4. PUT - Actualizar tarea
PUT http://localhost:3000/tareas/1  
{
  "completada": true
}

🔹 5. DELETE - Eliminar tarea
DELETE http://localhost:3000/tareas/1
"Tarea eliminada correctamente"

⚠️ Manejo de errores

La API maneja los siguientes códigos HTTP:

200 → Operación exitosa
201 → Recurso creado correctamente
400 → Datos inválidos o faltan de campos
404 → Recurso no encontrado

🧪 Ejemplo de error 400

{
  "mensaje": "Faltan campos obligatorios"
}

🧪 Ejemplo de error 404

{
  "mensaje": "Tarea no encontrada"
}

👨‍💻 Autor

Fabian Galdamez





