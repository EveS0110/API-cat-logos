import express from 'express';
import { produtoController } from '../controllers/ProdutoController.js';

const rotas = express.Router();

rotas.get('/', (req, res) => produtoController.listarTodos(req,res));
rotas.get('/:id',(req,res) => produtoController.buscarPorId(req, res));
rotas.post('/',(req, res) => produtoController.criar(req,res));
rotas.put('/:id', (req,res) => produtoController.atualizar(req,res));
rotas.delete("/:id", (req, res) => produtoController.deletar(req,res));

export default rotas;
