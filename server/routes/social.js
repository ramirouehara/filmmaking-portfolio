/*

API de Social Lins

GET    /api/social          → traer todas las redes
POST   /api/social          → agregar una red (admin)
PUT    /api/social/:id      → editar una red (admin)
DELETE /api/social/:id      → eliminar una red (admin)

*/ 

const express = require('express');
const router = express.Router();
const pool = require('../db');

//GET    /api/social          → traer todas las redes

router.get('/', async (req, res) => {
    try {
        
        const respuesta = await pool.query('SELECT * FROM social_links');
         
         res.status(200).json(respuesta.rows);

    } catch (error) {

        res.status(500).json({ error: error.message })
        
    }
});

//POST   /api/social          → agregar una red (admin)

router.post('/', async (req, res) => {
    try {
        
        const { social_url, icon, platform, display_order } = req.body
        const result = await pool.query('INSERT INTO social_links (social_url, icon, platform, display_order) VALUES ($1,$2,$3,$4) RETURNING *', 
            [social_url, icon, platform, display_order]);

        res.status(201).json(result.rows[0]);

    } catch (error) {
        
        res.status(500).json({ error: error.message });

    }
});



//PUT    /api/social/:id      → editar una red (admin)

router.put('/:id', async (req, res) => {
    try {

        const { id } = req.params;
        const { social_url, icon, platform, display_order } = req.body
        const result = await pool.query('UPDATE social_links SET social_url=$1, icon=$2, platform=$3, display_order=$4 WHERE id_social=$5 RETURNING *', 
            [social_url, icon, platform, display_order, id]);

        if (result.rows.length === 0) 
            return res.status(404).json({ error: 'Red Social no Encontrada' });

        res.status(200).json(result.rows[0]);
        
        
    } catch (error) {

        res.status(500).json({ error: error.message });
        
    }
});


//DELETE /api/social/:id      → eliminar una red (admin)

router.delete('/:id', async (req, res) => {
 try {
    
    const { id } = req.params;
    const result = await pool.query('DELETE FROM social_links WHERE id_social=$1 RETURNING *', 
        [id]);
    
    if (result.rows.length === 0) 
        return res.status(404).json({ error: 'Red Social no Encontrada' });

    res.status(200).json({ message: 'Red Social Eliminada' });
    
 } catch (error) {

    res.status(500).json({ error: error.message });
    
 }
});


//EXPORTAMOS

module.exports = router;



