const IProductRepository = require('../../domain/repositories/IProductRepository');

class InMemoryProductRepository extends IProductRepository {
  constructor() {
    super();
    this.products = [];
  }

  async create(product) {
    this.products.push(product);
    return product;
  }

  async findAll(filters = {}) {
    let result = [...this.products];

    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }
    if (filters.minPrice) {
      result = result.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search)
      );
    }

    const sortBy = filters.sortBy || 'createdAt';
    const order = filters.order === 'asc' ? 1 : -1;
    result.sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return -1 * order;
      if (a[sortBy] > b[sortBy]) return 1 * order;
      return 0;
    });

    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginated = result.slice(startIndex, endIndex);

    return {
      data: paginated,
      pagination: {
        page,
        limit,
        total: result.length,
        totalPages: Math.ceil(result.length / limit)
      }
    };
  }

  async findById(id) {
    return this.products.find(p => p.id === id) || null;
  }

  async update(id, product) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = product;
      return product;
    }
    return null;
  }

  async delete(id) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return true;
    }
    return false;
  }
}

module.exports = InMemoryProductRepository;
