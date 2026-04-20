const express = require('express');
const router = express.Router();
const tareas = require('./data');


// endpoint get para las tareas
router.get('/', (req, res) => {
    res.status(200).json(tareas);  
});

// GET tarea por ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'Los datos son invalidos'})
    }


    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ mensaje: 'tarea no encontrada' });
    }
    

    res.status(200).json(tarea);
});

// POST para crear tareas
router.post('/', (req, res)  => {
    const { titulo, descripcion, completada } = req.body;

    // ingresos de campos obligatorios 
    if (!titulo || !descripcion || completada === undefined) {
        return res.status(400).json({ mensaje: 'Faltan campos obligatorios: titulo, descripcion, completada'});
    }

    // validar tipo
    if (typeof completada !== 'boolean') {
        return res.status(400).json({ mensaje: 'El campo completada debe ser boolean (true/false)'});
    }

    const nuevaTarea = {
        id: tareas.length + 1,
        titulo, 
        descripcion, 
        completada
    };

    tareas.push(nuevaTarea);

    res.status(201).json({ mensaje: 'Tarea creada correctamente',
        tarea: nuevaTarea
    });
});

// PUT para actualizar tarea
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if(isNaN(id)) {
        return res.status(400).json ({ mensaje: 'Los datos son invalidos'});
    }
    
    const tarea = tareas.find(t => t.id === id);

    if(!tarea) {
        return res.status(404).json({ mensaje: 'Tarea no encontrada'});
    }

    const { titulo, descripcion, completada } = req.body;

    // Validacion de tarea si viene completada
     if (completada !== undefined && typeof completada !== 'boolean') {
        return res.status(400).json({ mensaje: 'El campo completada debe ser boolean'});
    }

    // Actualización parcial
    if (titulo !== undefined) tarea.titulo = titulo;
    if (descripcion !== undefined) tarea.descripcion = descripcion;
    if (completada !== undefined) tarea.completada = completada;

    res.status(200).json({
        mensaje: 'Tarea actualizada correctamente',
        tarea
    });
});

// DELETE eliminar tarea
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'Los datos son invalidos' });
    }

    const index = tareas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    const eliminada = tareas.splice(index, 1);

    res.status(200).json({ mensaje: 'Tarea eliminada correctamente',
        tarea: eliminada[0]
    });
});

module.exports = router;