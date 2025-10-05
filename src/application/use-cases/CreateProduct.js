class CreateProduct {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async execute(productData) {
    const Product = require('../../domain/entities/Product');
    const product = new Product({
      ...productData,
      id: Date.now().toString()
    });
    
    product.validate();
    return await this.productRepository.create(product);
  }
}

module.exports = CreateProduct;