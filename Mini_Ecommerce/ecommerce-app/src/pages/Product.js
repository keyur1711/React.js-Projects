import React from "react";

import { useContext } from "react";
import CartContext from "../Context/CartContext";

function Product() {
    const {addToCart} = useContext(CartContext);
  const products = [
    { id: 1, name: "iphone 15", price: 180000 },
    { id: 2, name: "Samsung Galaxy S25", price: 190000 },
    { id: 3, name: "google pixel 9", price: 160000 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Products</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <button style={{ padding: "5px 10px", cursor: "pointer" }}  onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
