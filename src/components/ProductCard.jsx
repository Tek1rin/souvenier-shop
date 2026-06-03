import { useState } from "react";
import "./ProductCard.css";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const [isActive, setIsActive] = useState(false);

  console.log(product.name, product.image_url);

  return (
    <Link to={`/product/${product.id}`} className="product-link">
      <div className="product-card">
        <div className="product-image-container">
          <img src={product.image_url} alt={product.name} />
        </div>

        <h3>{product.name}</h3>

        <p>{product.price} грн</p>

        <button
          className={`icon-btn ${isActive ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();

            setIsActive(!isActive);
          }}
        >
          <span className="add-to-cart">
            <img
              className="add-to-cart-icon"
              src="/addtocart.png"
              alt="До кошику"
            />
          </span>

          <span className="icon-close">✖</span>
        </button>
      </div>
    </Link>
  );
}
