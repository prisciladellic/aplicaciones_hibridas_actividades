const ProductManager = require('./ProductManager.js');

const productos = new ProductManager();

async function addProducts() {
    await productos.addProduct('Noches Blanchas','Fiódor Dostoyevski', 12000);
    await productos.addProduct('Siddhartha','Hermann Hesse', 10000);
    await productos.addProduct('Memorias del Subsuelo','Fiódor Dostoyevski', 13000);
    await productos.addProduct('Crimen y Castigo','Fiódor Dostoyevski', 15000);
}

async function readProducts(){
    await addProducts();

    const data = await productos.getProducts();
    console.table(data);
}

async function findProduct() {
    const producto = await productos.getProductById("b648d2b6-b916-4bd9-a23e-2b0f3b0cb49b");
    console.table(producto);
}

async function deleteProduct(){
    const producto = await productos.deleteProductById("b648d2b6-b916-4bd9-a23e-2b0f3b0cb49b");
    console.table(producto);
}

async function updateProduct(){
    const producto = await productos.updateProductById("ba3ca50a-83c6-44ef-9523-86d88a67059c", { nombre: "Notas del Subsuelo"});
    console.table(producto);
}

updateProduct();