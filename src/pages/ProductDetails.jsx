import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../services/productService";
import CustomerReviews from "../components/CustomerReviews";
import { IoMdArrowBack } from "react-icons/io";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [customerReview, setCustomerReview] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      const res = await fetchProductById(Number(id));

      setProduct(res);
      setCustomerReview(res.reviews);
    };
    load();
  }, [id]);

  if (!product) return <div>Product not found</div>;

  return (
    <>
      <div className="ml-5">
        <button
          className="cursor-pointer hover:text-blue-400"
          onClick={() => history.back()}
        >
          <IoMdArrowBack size={30} />
        </button>
      </div>
      <div className="flex items-center justify-center gap-10">
        <div>
          <img src={product.thumbnail} alt={product.title} />
          <button
            className=" bg-orange-400 text-white hover:bg-amber-100 hover:text-black p-3 mx-16 my-4 rounded-lg cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
          >
            Add to Cart
          </button>
          <h1>
            <span className="text-lg font-bold gap-1">$</span>
            {product.price}
          </h1>
          <h2 className="text-xl font-bold">{product.title}</h2>
          <h2 className="flex gap-1">
            <span className="font-bold gap-5">Rating:</span>
            {product.rating}
          </h2>
          <h2 className="flex gap-1">
            <span className="font-bold">In Stock:</span>
            {product.stock}
          </h2>
          <div className="pt-4">
            <span className="font-bold">Product Description</span>
            <p className="wrap-break-word max-w-sm">{product.description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-xl font-bold">Customer Review</h1>
          {customerReview.map((r, i) => (
            <CustomerReviews
              key={i}
              rating={r.rating}
              comment={r.comment}
              reviewerName={r.reviewerName}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
