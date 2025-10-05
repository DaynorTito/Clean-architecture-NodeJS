const express = require('express');
const InMemoryProductRepository = require('./infrastructure/repositories/InMemoryProductRepository');
const CreateProduct = require('./application/use-cases/CreateProduct');
const GetProducts = require('./application/use-cases/GetProducts');
const GetProductById = require('./application/use-cases/GetProductById');
const UpdateProduct = require('./application/use-cases/UpdateProduct');
const DeleteProduct = require('./application/use-cases/DeleteProduct');
const ProductController = require('./infrastructure/http/controllers/ProductController');
const createProductRoutes = require('./infrastructure/http/routes/productRoutes');
const errorHandler = require('./infrastructure/http/middlewares/errorHandler');

const app = express();
app.use(express.json());

const productRepository = new InMemoryProductRepository();

const useCases = {
  createProduct: new CreateProduct(productRepository),
  getProducts: new GetProducts(productRepository),
  getProductById: new GetProductById(productRepository),
  updateProduct: new UpdateProduct(productRepository),
  deleteProduct: new DeleteProduct(productRepository)
};

const productController = new ProductController(useCases);
const productRoutes = createProductRoutes(productController);

app.use('/api/products', productRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
