class Product {
  constructor({ id, name, description, price, category, stock, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }

  validate() {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Product name is required');
    }
    if (this.price < 0) {
      throw new Error('Price must be positive');
    }
    if (this.stock < 0) {
      throw new Error('Stock must be positive');
    }
  }
}

module.exports = Product;
