import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  return (
    <div
      className="border rounded-2xl border-blue-300"
      onClick={() => navigate(`products/${product.id}`)}
    >
      <div className="flex flex-col items-center justify-center">
        <img
          className="w-32 h-32"
          src={product.thumbnail}
          alt={product.title}
        />
        <h2>{product.title}</h2>
      </div>
      <div className="flex items-center justify-center">
        <button
          className=" bg-orange-400 text-white hover:bg-amber-100 hover:text-black p-3 mx-16 my-4 rounded-lg cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
