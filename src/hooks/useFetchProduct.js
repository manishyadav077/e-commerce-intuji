import { useEffect, useState } from "react";
import { fetchProducts } from "../services/productService";

export const useFetchProduct = (limit) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts({ limit });
        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [limit]);

  return { products, error, loading, setProducts };
};


