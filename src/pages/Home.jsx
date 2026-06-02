import { useState } from "react";
import CategoriesList from "../components/CategoryList";
import Product from "./Product";
import { useParams, useSearchParams } from "react-router-dom";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  // const { slug } = useParams();

  return (
    <div>
      <CategoriesList setSelectedCategory={setSelectedCategory} />
      <Product selectedCategory={selectedCategory} />
    </div>
  );
};

export default Home;
