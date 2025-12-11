import { IoMdArrowBack } from "react-icons/io";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  if (cart.length === 0) {
    return <div className="p-4">Your cart is empty.</div>;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + tax;

  return (
    <div className="p-4">
      <div className="ml-5">
        <button
          className="cursor-pointer hover:text-blue-400"
          onClick={() => history.back()}
        >
          <IoMdArrowBack size={30} />
        </button>
      </div>
      <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border p-3 mb-3 rounded"
        >
          <div className="flex items-center gap-4">
            <img src={item.thumbnail} alt={item.title} width={80} />
            <div>
              <h2 className="font-medium">{item.title}</h2>

              <p className="text-gray-700"> ${item.price}</p>

              <p className="font-semibold">
                Total: $ {item.price * item.quantity}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 py-1 bg-gray-300 rounded cursor-pointer"
            >
              −
            </button>

            <span className="font-semibold">{item.quantity}</span>

            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 py-1 bg-gray-300 rounded cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="mt-5 text-xl font-bold">Grand Total: $ {grandTotal}</div>
    </div>
  );
};

export default Cart;
