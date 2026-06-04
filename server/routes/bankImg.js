/*

API de Bank de Imagenes

GET    /api/bank-img        → traer todas las imágenes
POST   /api/bank-img        → subir una imagen (admin)
DELETE /api/bank-img/:id    → eliminar una imagen (admin)

*/

//Importaciones

const express = require('express');
const router = express.Router();
const pool = require('../db');

//GET    /api/bank-img        → traer todas las imágenes

router.get('/', async (req, res) => {
    try {

        const result = await pool.query('SELECT * FROM bank_img');

        if (result.rows.length === 0) return res.status(404).json({ message: 'No se Encontraron Imagenes'});

        res.status(200).json(result.rows);
        
    } catch (error) {

        res.status(500).json({ error: error.message });

    }
});

//POST   /api/bank-img        → subir una imagen (admin)

router.post('/', async (req, res) => {

    try {

        const { img_url_path } = req.body;
        const result = await pool.query('INSERT INTO bank_img (img_url_path) VALUES ($1) RETURNING *',
            [img_url_path]);
        
        res.status(201).json(result.rows[0]);
        
        
    } catch (error) {
        
        res.status(500).json({ error: error.message });

    }
})

//DELETE /api/bank-img/:id    → eliminar una imagen (admin)

router.delete('/:id', async (req, res) => {
    try {

        const { id } = req.params;
        const result = await pool.query('DELETE FROM bank_img WHERE id_img=$1 RETURNING *',
            [id]);

        if (result.rows.length === 0) 
            return res.status(404).json({ message: 'No se encontro la Imagen Solicitada'});

        res.status(200).json({ message: 'Imagen eliminada con Exito'});
        
    } catch (error) {

        res.status(500).json({ error: error.message });
        
    }
})


//EXPORTAMOS

module.exports = router;



