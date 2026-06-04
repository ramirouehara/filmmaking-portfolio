/*
API de Whatsapp

GET    /api/wpp             → traer número y mensaje
PUT    /api/wpp             → editar número y mensaje (admin)

*/

//IMPORTACIONES

const express = require('express');
const router = express.Router();
const pool = require('../db');

//GET    /api/wpp             → traer número y mensaje

router.get('/', async (req, res) => {
    try {

        const result = await pool.query('SELECT * FROM wpp_button');
    
        if (result.rows.length === 0) 
            return res.status(404).json({ message: 'No se encontro lo solicitado' });

        res.status(200).json(result.rows);
        
    } catch (error) {

        res.status(500).json({ error: error.message });

    }
});

//PUT    /api/wpp             → editar número y mensaje (admin)

router.put('/', async (req, res) => {
    try {

        const { message, number } = req.body;
        const result = await pool.query('UPDATE wpp_button SET message=$1, number=$2 RETURNING *',
            [message, number]);

        if (result.rows.length === 0) 
            return res
                .status(404)
                .json({ message: 'No se encontro el Recurso Solicitado' });

        res
            .status(200)
            .json(result.rows[0]);

    } catch (error) {

        res.status(500).json({ error: error.message });
        
    } 
});

//EXPORTAMOS

module.exports = router;
