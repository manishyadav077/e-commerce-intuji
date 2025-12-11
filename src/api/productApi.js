export const API_URL = {
  getAllProducts: (limit) => `/products?limit=${limit}`,
  getProductById: (id) => `/products/${id}`,
  searchProduct: (query) => `/products/search?q=${query}`,
  getProductsCategory: "/products/categories",
  getProductBySlug:(slug)=> `/products/category/${slug}`
};
