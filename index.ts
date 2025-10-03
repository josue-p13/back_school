import express from 'express';
import type {Request, Response} from 'express';

const app = express()
const PORT = process.env.PORT || 5000;

app.get('/', (req:Request, res:Response)=>{
    res.send('Hola bbs')
})

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en el puerto ${PORT}`);
})
