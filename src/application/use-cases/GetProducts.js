class GetProducts {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async execute({ 
    page = 1, 
    limit = 10, 
    sortBy = 'createdAt', 
    order = 'desc',
    category,
    minPrice,
    maxPrice,
    search
  }) {
    const filters = {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      order,
      category,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      search
    };

    return await this.productRepository.findAll(filters);
  }
}

module.exports = GetProducts;
