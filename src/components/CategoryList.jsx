import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProductsCategory } from "../services/productService";

const CategoriesList = ({ setSelectedCategory }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchProductsCategory();
      setCategories(data);
    };
    load();
  }, []);

  if (!categories.length) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 overflow-x-auto py-2 px-4">
      <h2 className="text-lg font-bold">Filter By Category</h2>
      {categories.slice(0, 5).map((c) => (
        <Link
          key={c.slug}
          onClick={() => onClick(setSelectedCategory(c.slug))}
          className="px-3 cursor-pointer py-2 rounded-md border text-sm whitespace-nowrap hover:shadow"
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
};

export default CategoriesList;
