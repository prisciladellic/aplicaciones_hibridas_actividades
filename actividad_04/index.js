const Product = require('./model/ProductManager.js');
const express = require('express');

// variables de entorno, puerto
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT;

const model = new Product();

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Soy una API</h1>
        <ul>
        <li><a href="/api/products">Productos</a></li>
        </ul>
        `);
});

// obtener productos (json)
app.get('/api/products', async (req, res) => {
    try {
        const list = await model.getProducts();
        res.json(list);
    } catch(error) {
        console.log(error);
        res.status(500).json({msg: "Estamos presentando inconvenientes, intente nuevamente más tarde por favor."});
    }
});

// obtener productos x id
app.get('/api/products/:id', async (req, res) => {
    const {id}= req.params;
    const data = await model.getProductById(id);
    
    if(data == 'Not Found'){
        res.status(404).json({msg: "Producto no encontrado."});
        return;
    }

    res.json(data);
});

app.post('/api/products', async (req, res) => {
    try {
        const body = req.body;
        const {name, author, price} = body;
        if(!name || !author || !price) {
            res.status(400).json({msg: "Hay campos incompletos."});
            return;
        }
        const id = await model.addProduct(body);
        res.status(200).json({msg: "Producto guardad", id});
    } catch(error) {
        console.log(error);
        res.status(500).json({msg: "Estamos presentando inconvenientes, intente nuevamente más tarde por favor."});
    }
});

console.log('API');

app.listen( port, () => {
    console.log(`Servidor Web en el puerto ${port}`);
});