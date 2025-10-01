import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import 'dotenv/config';
import './src/database/dbConnection';
import productosRouter from './src/routes/productos.routes';
import usuariosRouter from './src/routes/usuarios.routes';


const app = express();
//middlewares: funciones que se ejecutan antes de las rutas
app.use(cors()); //permite conexiones remotas
app.use(express.json()); //puedo tomar del objeto requestdatos en formato json
app.use(morgan('dev')); //me muestra en la consola informacion extra de las solicitudes get, post, put etc
//console.log (path.join(__dirname, 'public'));
app.use(express.static(path.join( 'public'))); //esto nos permite poder ejecutar los archivos estáticos de...


app.set('port', process.env.PORT || 4000);
app.listen( app.get('port'), () => {
    console.log('app running on port', app.get('port'));
    });
