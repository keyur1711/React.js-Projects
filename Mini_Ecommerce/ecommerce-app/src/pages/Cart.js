import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  // 👉 Calculate total price
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - ₹{item.price}
                <button
                  style={{ marginLeft: "10px", cursor: "pointer" }}
                  onClick={() => removeFromCart(item.id)}
                >
                  ❌ Remove
                </button>
              </li>
            ))}
          </ul>

          {/* ✅ Show total price */}
          <h3>Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;
