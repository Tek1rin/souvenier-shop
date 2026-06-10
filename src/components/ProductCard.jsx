import "./ProductCard.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { cart, addToCart, removeItem } = useCart();

  const isInCart = cart.some((item) => item.id === product.id);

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
          className={`icon-btn ${isInCart ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();

            if (isInCart) {
              removeItem(product.id);
            } else {
              addToCart(product);
            }
          }}
        >
          <span className="add-to-cart">
            <img
              className="add-to-cart-icon"
              src={isInCart ? "/removefromcart.png" : "/addtocart.png"}
              alt="До кошику"
            />
          </span>
        </button>
      </div>
    </Link>
  );
}
