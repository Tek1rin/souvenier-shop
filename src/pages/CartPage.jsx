import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import "./CartPage.css";

export default function CartPage() {
  const { cart, setCart } = useContext(CartContext);

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item,
    );

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item,
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>🛒 Ваш кошик порожній</h2>

        <p>Додайте товари до кошика, щоб оформити замовлення</p>

        <Link to="/catalog">Перейти до каталогу</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image_url} alt={item.name} />

            <div className="cart-item-info">
              <h3>{item.name}</h3>

              <p>
                {item.price} € × {item.quantity}
              </p>

              <p>Всього: {item.price * item.quantity} €</p>

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Разом</h2>

        <div className="cart-total">{totalPrice} €</div>

        <Link to="/checkout" className="checkout-btn">
          Оформити замовлення
        </Link>
      </div>
    </div>
  );
}
