require ('dotenv').config();


const express = require('express');
const cors = require('cors');


const videosRoutes = require('./routes/videos');
const aboutRoutes = require('./routes/about');
const bankImgRoutes = require('./routes/bankImg');
const socialRoutes = require('./routes/social');
const wppRoutes = require('./routes/wpp');


const app = express();
const PORT = process.env.PORT || 3001;



app.use(cors()); //cors es una funcion para q se puedan recibir request de distintos puertos
app.use(express.json()) //.json es una funcion para q express pueda leer formato JSON

//estos middlewares van arriba porq se tienen q ejecutar antes de q vaya al enrutamiento
//app.use se utiliza especificamente para los Middlewares


//Enrutamiento de videos.js

app.use('/api/videos', videosRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/bank-img', bankImgRoutes);
app.use('/api/social', socialRoutes);
app.use('/api/wpp', wppRoutes);


app.get('/', (req,res) => {
  res.send('Servidor Funcando');
});


app.listen(PORT, () => {
  console.log(`El servidor esta corriendo en el puerto ${PORT}`);
});
