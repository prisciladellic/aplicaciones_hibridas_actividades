const ProductManager = require('./ProductManager.js');

const productos = new ProductManager();

async function addProducts() {
    await productos.addProduct('Libro Noches Blanchas');
    await productos.addProduct('Libro Siddharta');
    await productos.addProduct('Libro Memorias del Subsuelo');
}

async function readProducts(){
    await addProducts();

    const data = productos.getProducts();
    console.table(data);
}

async function findProduct() {
    const producto = await productos.getProductById("3dd743d0-a8cc-42e2-9cb7-75a20951a80c");
    console.table(producto);
}

readProducts();
findProduct();