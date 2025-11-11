import { Produtos } from '../models/Produtos.js';

let produtos = [];
let proximoId= 1;

export class ProdutoController {
    listarTodos(req,res) {
        res.status(200).json(produtos);
    }

    buscarPorId(req,res) {
        const id = parseInt(req.params.id);
        const produto = produtos.find(p => p.id === id);

        if(!produto) {
            return res.status(400).json({mensage: "Produto não encontrado!"});

        }
        res.status(200).json(produto);
    }
    criar(req,res) {
        const {nome, categoria, preco } = req.body;
        if(!nome || !categoria || !preco === undefined) {
            return res.status(400).json({message: "Nome, Categoria e Preco são obrigatórios"});

        }
        const novoProduto = new Produtos (proximoId++, nome, categoria, preco);
        produtos.push(novoProduto);

        res.status(200).json({message: "Produto criado com sucesso!"})
    }
    atualizar(req,res) {
        const id = parseInt(req.params.id);
        const produto = produtos.find(p => p.id === id);   

        if(!produto) {
            return res.status(400).json({message: "Produto não encontrado"});
        
        }
        const  {nome, categoria, preco } = req.body

        if(nome !== undefined)produto.nome = nome;
        if(categoria !==undefined)produto.categoria = categoria;
        if(preco !==undefined)produto.preco = preco;

        res.status(200).json(produto);

    }
    deletar(req,res) {
        const id = parseInt(req.params.id);
        const index = produtos.findIndex(p => p.id === id);

        if(index === -1) {
            return res.status(404).json({message: "produto não encontrado"});
        }

        produto.splice(index,1);
        res.status(200).send("Produto excluído com sucesso");

    }
}

export const produtoController = new ProdutoController();

