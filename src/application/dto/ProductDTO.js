class ProductDTO {
  static fromEntity(product) {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    };
  }

  static toEntity(data) {
    return new (require('../../domain/entities/Product'))(data);
  }
}

module.exports = ProductDTO;
