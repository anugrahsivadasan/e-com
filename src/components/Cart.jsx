import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce(
  (sum, item) => sum + item.price * (item.qty || 1),
  0
);


  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-black text-white px-6 py-2 rounded-xl"
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 bg-white p-4 rounded-xl shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item.name}</h2>
              <p>₹{item.price} × {item.qty}</p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-medium"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 text-right">
        <h2 className="text-xl font-bold">Total: ₹{total}</h2>
        <button className="mt-3 bg-black text-white px-6 py-3 rounded-xl">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
