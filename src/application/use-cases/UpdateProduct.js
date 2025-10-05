class UpdateProduct {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async execute(id, productData) {
    const existing = await this.productRepository.findById(id);
    if (!existing) {
      throw new Error('Product not found');
    }

    const Product = require('../../domain/entities/Product');
    const updated = new Product({
      ...existing,
      ...productData,
      id,
      updatedAt: new Date()
    });

    updated.validate();
    return await this.productRepository.update(id, updated);
  }
}

module.exports = UpdateProduct;
