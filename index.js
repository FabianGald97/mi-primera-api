const express = require('express');
const tareasRouter = require('./routes');


const app = express();
const PORT = 3000;


app.use(express.json()); // leer con json

// rutas
app.use('/tareas', tareasRouter);

// mensaje en servidor 
app.get('/', (req, res)=> {
    res.send('Servidor funcionando');
});

// arrancar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});