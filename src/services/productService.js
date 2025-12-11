import { data } from "react-router-dom";
import { API_URL } from "../api/productApi";

const baseURL = import.meta.env.VITE_API_URL;

export const fetchProducts = async ({ limit }) => {
  try {
    const res = await fetch(baseURL + API_URL.getAllProducts(limit));

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Service error", error);
    throw error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const res = await fetch(baseURL + API_URL.getProductById(id));
    if (!res.ok) {
      throw new Error("Failed to get products");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("failed to fetch product by id", error);
    throw error;
  }
};

export const fetchProductsCategory = async () => {
  try {
    const res = await fetch(baseURL + API_URL.getProductsCategory);
    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch categories", error);
    throw error;
  }
};

export const fetchProductBySlug = async (slug) => {
  try {
    const res = await fetch(baseURL + API_URL.getProductBySlug(slug));
    if (!res.ok) {
      throw new Error("Failed to fetch product by slug");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch product by slug", error);
    throw error;
  }
};

export const searchProducts = async (query) => {
  try {
    const res = await fetch(baseURL + API_URL.searchProduct(query));
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};
