const fs = require('fs/promises');

class ProductManager {
    path = "actividad_02/products.json";
    products = [];

    constructor() {
        this.loadProducts();
    }

    async loadProducts() {
        try {
            const data = await fs.readFile(this.path);
            this.products = JSON.parse(data);
        } catch (error) {
            this.products = [];
        }

    }

    async saveProduct(){
        const data = JSON.stringify(this.products, null, 2);
        await fs.writeFile(this.path, data);
    }

    async addProduct(product){
        await this.loadProducts();
        const id = crypto.randomUUID();
        this.products.push({
            id: id,
            nombre: product
        });

        await this.saveProduct();
    }

    getProducts(){
        return this.products;
    }

    async getProductById(id) {
        await this.loadProducts();
        const product = this.products.find(p => p.id === id);
        return product;
    }
}

module.exports = ProductManager;