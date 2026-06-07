import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import "./ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [quantity, setQuantity] = useState(1);

  const [relatedProducts, setRelatedProducts] = useState([]);

  const { cart, setCart } = useContext(CartContext);

  const addToCart = () => {
    const existingItem = cart.find((item) => item.id === product.id);

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + quantity,
            }
          : item,
      );
    } else {
      updatedCart = [
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          quantity,
        },
      ];
    }

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert("Товар додано до кошика");
  };

  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);

        fetch(`http://localhost:3000/products/category/${data.category_id}`)
          .then((res) => res.json())
          .then((products) => {
            const filtered = products.filter((item) => item.id !== data.id);

            setRelatedProducts(filtered);
          });
      });
  }, [id]);

  if (!product) {
    return <h2>Завантаження...</h2>;
  }

  console.log(product);

  return (
    <div className="product-page">
      <div className="product-main">
        {/* Большая картинка */}
        <div className="product-image">
          <img src={product.image_url} alt={product.name} />
        </div>

        {/* Информация */}
        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>

          <div className="product-price">{product.price} €</div>

          <div className="product-stock">
            В наявності: {product.stock_quantity}
          </div>

          {/* Описание */}
          <div className="product-description">
            <h2>Опис товару</h2>

            <p>{product.description}</p>
          </div>

          <div className="quantity-box">
            <label>Кількість:</label>

            <input
              type="number"
              min="1"
              max={product.stock_quantity}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>

          <button className="add-cart-btn" onClick={addToCart}>
            Додати до кошика
          </button>
        </div>
      </div>

      {/* Рекомендации */}
      <div className="related-products">
        <h2>Вам також може сподобатись</h2>

        <div className="related-grid">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
