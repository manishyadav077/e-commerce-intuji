import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { FaCartShopping } from "react-icons/fa6"



const TopCartIcon = () => {
    const {cart} = useCart()

    const totalItems = cart.reduce((sum, item)=> sum + item.quantity ,0)

  return (
    <Link to="/cart" className="relative inline-block">
      <FaCartShopping size={25}/>

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full bg-red-500 text-white">{totalItems}</span>
      )}
    </Link>
  )
}

export default TopCartIcon
