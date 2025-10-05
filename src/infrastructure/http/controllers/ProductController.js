const ProductDTO = require('../../../application/dto/ProductDTO');

class ProductController {
  constructor(useCases) {
    this.createProduct = useCases.createProduct;
    this.getProducts = useCases.getProducts;
    this.getProductById = useCases.getProductById;
    this.updateProduct = useCases.updateProduct;
    this.deleteProduct = useCases.deleteProduct;
  }

  async create(req, res, next) {
    try {
      const product = await this.createProduct.execute(req.body);
      res.status(201).json(ProductDTO.fromEntity(product));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await this.getProducts.execute(req.query);
      res.json({
        data: result.data.map(ProductDTO.fromEntity),
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const product = await this.getProductById.execute(req.params.id);
      res.json(ProductDTO.fromEntity(product));
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const product = await this.updateProduct.execute(req.params.id, req.body);
      res.json(ProductDTO.fromEntity(product));
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await this.deleteProduct.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ProductController;
