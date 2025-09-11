const fs = require('fs/promises');

class ProductManager {
    path = "./data/products.json";
    products = [];

    constructor(products = []) {
        this.products = products;
    }

    async loadProducts() {
            const data = await fs.readFile(this.path);
            this.products = JSON.parse(data);
            return this.products;
    }

    async saveProduct(){
        const data = JSON.stringify(this.products, null, 2);
        try {
            await fs.writeFile(this.path, data);
            console.log('Datos guardados correctamente');
        } catch (error) {
            console.error('Los datos no se han podido guardar');
        }
    }

    async addProduct(product){
        this.products = await this.loadProducts();
        const id = crypto.randomUUID();
        this.products.push({
            id: id,
            name: product.name,
            author: product.author, 
            price: product.price
        });

        await this.saveProduct();
        return id;
    }

    async getProducts(){
        this.products = await this.loadProducts(); 
        return this.products;
    }

    async getProductById(id) {
        await this.loadProducts();
        const product = this.products.find(p => p.id === id);

        return product ? product : 'Not Found';
    }

    async deleteProductById(id) {
        this.products = await this.loadProducts();

        const index = this.products.findIndex(p => p.id === id);
        if (index == -1){
            return 'Not Found';
        } else {
            this.products.splice(index, 1);
            await this.saveProduct();
            return index;
        }
    }

    async updateProductById(id, product){
        this.products = await this.loadProducts();

        const index = this.products.findIndex(p => p.id === id);
        if (index == -1){
            return 'Not Found';
        } else {
            this.products[index] = { ...this.products[index], ...product};
            await this.saveProduct();
            return this.products[index];
        }
    }
}

module.exports = ProductManager;