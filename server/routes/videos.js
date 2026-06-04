const express = require('express');
const router = express.Router(); //Router() es como una mini aplicación de Express. En vez de usar app.get(), app.post() etc. 
// directamente, usás router.get(), router.post(). 
// Esto te permite separar las rutas en archivos distintos y luego conectarlos todos en el index.js.
const pool = require('../db'); //importamos la DB



//GET de Videos

router.get('/', async (req, res) => {
  try {

    const result = await pool.query('SELECT * FROM projects_videos ORDER BY date DESC'); //traemos todos los datos de
    //los videos en orden descendente, .query es una propiedad de pg
    res.json(result.rows);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});


//GET de Videos:id

router.get('/:id', async (req, res) => {
  try {

    const { id } = req.params; //solamente queremos el id entonces destructuramos para solamente recibir el id
    const result = await pool.query('SELECT * FROM projects_videos WHERE video_id = $1', [id]/*pg siempre espera un array*/);
    // $1, $2, $3... son placeholders que se reemplazan por los valores del array en el mismo orden
    // Es una medida de seguridad para evitar SQL injection
    //'WHERE video_id = $1 AND category = $2', [id, category]

    if (result.rows.length === 0) 
      return res.status(404).json({ error: 'Video No Encontrado' });

    res.json(result.rows[0]); //ES DEMASIADO IMPORTANTE ESTA LINEA
    // Si result.rows está vacío (length === 0) significa que no encontró el video → manda 404 y parara ahi.
    // Si encontró algo, como video_id es PRIMARY KEY siempre será máximo 1 elemento
    // result.rows[0] accede a ese único elemento del array q seria el indice 0

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});


//POST de Videos

router.post('/', async (req, res) => {
  try {

    const { title, description, category, team, technical_data, thumbnail, video_url, video_file_path, date } = req.body 
    //// req.params → datos que vienen en la URL (/api/videos/5)
    // req.body → datos que vienen en el cuerpo del request (JSON con los datos del formulario)
    // En POST usamos req.body porque el frontend manda los datos dentro del request, no en la URL
    const result = await pool.query(
      'INSERT INTO projects_videos (title, description, category, team, technical_data, thumbnail, video_url, video_file_path, date) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *',
      //con RETURNING hacé el INSERT y nos devolvuelve el registro que acabas de crear 
      [title, description, category, team, technical_data, thumbnail, video_url, video_file_path, date]);
      res.status(201).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});



//PUT de Videos

router.put('/:id', async (req, res) => {
  try {

    const { id } = req.params;
    const { title, description, category, team, technical_data, thumbnail, video_url, video_file_path, date } = req.body;
    const result = await pool.query('UPDATE projects_videos SET title=$1, description=$2, category=$3, team=$4, technical_data=$5, thumbnail=$6, video_url=$7, video_file_path=$8, date=$9 WHERE video_id=$10 RETURNING *', 
      [title, description, category, team, technical_data, thumbnail, video_url, video_file_path, date, id]);

    if (result.rows.length === 0) return res.status(404).json({ error: 'No se encontro el Video'});

    res.json(result.rows[0])

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});


//DELETE de Videos 

router.delete('/:id', async(req, res) => {
  try {

    const { id } = req.params;
    const result = await pool.query('DELETE from projects_videos WHERE video_id=$1 RETURNING *',[id]);

    if (result.rows.length === 0) return res.status(404).json({ error: 'Video no Encontrado' });

    res.json({ message: 'Video Eliminado' });
    
  } catch (error) {

    res.status(500).json({ error: error.message });
    
  }
});


module.exports = router; //exportamos router para luego unir todo en index.js





