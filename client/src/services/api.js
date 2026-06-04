/*
Para que es esta carpeta?

Sin services/api.js, cada vez que necesitás traer los videos tendrías que escribir 
esto dentro del componente:


En Home.jsx
const response = await axios.get('http://localhost:3001/api/videos')
const data = response.data

El problema es que si usás esa misma llamada en 3 componentes distintos, la repetís 3 veces. 
Y si el día de mañana cambia la URL del backend, tenés que ir a cambiarla en 3 lugares.


----------------------------------------------------------------------------------------


Con services/api.js lo escribís una sola vez:

aca en services/api.js pones esto 

export const getVideos = () => axios.get('http://localhost:3001/api/videos')


-------------------------------------------------------------------------------------


Y en cualquier componente que lo necesite simplemente importás la función:

en Home.jsx por ejmplo

import { getVideos } from '../services/api'

const data = await getVideos()



En resumen, services/ es el lugar donde centralizás todas las llamadas al backend.
Si algo cambia en la API, 
lo cambiás en un solo archivo y se actualiza en toda la app.


*/

const API = 'http://localhost:3001';

export const getVideos = async () => {
    const response = await fetch(`${API}/api/videos`);
    const data = await response.json();
    return data;
}
