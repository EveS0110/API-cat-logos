import express from 'express';
import produtoRouter from './routes/produtoRouter.js'

const app = express();
app.use(express.json());

const PORT = 3000

app.use('/produtos', produtoRouter);

app.get('/', (req, res) => {
    res.status(200).send("Bem - vindo á API do Catálogo!")
});

app.listen(PORT, () =>{
    console.log("Servidor escutando!")
});