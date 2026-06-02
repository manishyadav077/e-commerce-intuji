import { useOutletContext } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useFetchProduct } from "../hooks/useFetchProduct";
import Pagination from "../components/Pagination";
import { useEffect, useState } from "react";
import { LuLoader } from "react-icons/lu";
import { fetchProducts, searchProducts } from "../services/productService";
import { useDebounce } from "../hooks/useDebounce";

const PAGE_SIZE = 40;

const Product = ({ selectedCategory }) => {
  const { loading, error, products, setProducts } = useFetchProduct(500);

  // console.log("selected product", selectedCategory)

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const { searchQuery } = useOutletContext();
  const debouncedSearch = useDebounce(searchQuery, 500);
  useEffect(() => {
    const fetchSearchedProducts = async () => {
      if (debouncedSearch) {
        const data = await searchProducts(debouncedSearch);
        setProducts(data.products);
      } else {
        const data = await fetchProducts({ limit: 500 });
        setProducts(data.products);
      }
    };
    fetchSearchedProducts();
  }, [debouncedSearch]);

  const [currentPage, setCurrentPage] = useState(
    () => localStorage.getItem("currentPage") || 0,
  );

  useEffect(() => {
    localStorage.setItem("currentPage", currentPage);
  }, [currentPage]);

  const totalProduct = filteredProducts.length;
  const noOfPages = Math.ceil(totalProduct / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  if (loading)
    return (
      <div className="flex items-center justify-center">
        <LuLoader />
      </div>
    );
  if (error)
    return (
      <div className="text-red-500 flex items-center justify-center">
        Error: {error}
      </div>
    );
  return (
    <>
      <div
        className="grid 
  gap-4
  grid-cols-[repeat(auto-fill,minmax(250px,1fr))] mx-5 cursor-pointer"
      >
        {filteredProducts.slice(start, end).map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
      <div className="my-4">
        <Pagination
          noOfPages={noOfPages}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
        />
      </div>
    </>
  );
};

export default Product;
