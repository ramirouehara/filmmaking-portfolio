const express = require('express');
const router = express.Router();
const pool = require('../db');

//Get de About

router.get('/', async (req, res) => {
  try {

    const result = await pool.query('SELECT * from about_me');

    if (result.rows.length === 0) return res.status(404).json({ error: 'Archivo No Encontrado' });

    res.send(200).json({ message: 'Operacion Realizada con Exito' });

  } catch (error) {

    res.status(500).json({ error: message });

  }
});

//Post de About

router.post('/', async (req, res) => {
  try {

    const { id, img_url, description } = req.body;
    const result = await pool.query('INSERT INTO about_me (img_url, description) VALUES ($1, $2) RETURNING *', 
      [img_url, description]);

    res.status(201).json(result.rows[0]);
    
  } catch (error) {

    res.status(500).json({ error: message })

  }
});


//Put de About bio

router.put('/bio', async (req, res) => {
  try {
    
    const { description } = req.body;
    const result = await pool.query('UPDATE about_me SET description=$1 WHERE id=1 RETURNING *', 
      [description]);
  
    res.status(200).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({ error: error.message });
    
  }
});


//Put de About img

router.put('/image', async (req, res) => {
  try {
    
    const { img_url } = req.body;
    const result = await pool.query('UPDATE about_me SET img_url=$1 WHERE id=1 RETURNING *',
      [img_url]);
  
    res.status(200).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({ error: error.message });
    
  }
});

//EXPORTAMOS

module.exports = router;