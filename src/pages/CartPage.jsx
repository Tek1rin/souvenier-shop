import { useState } from "react";
import "./CartPage.css";

export default function CartPage() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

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

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div>
      <h1>Кошик</h1>

      {cart.map((item) => (
        <div key={item.id}>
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

          <button onClick={() => removeItem(item.id)}>Видалити</button>
        </div>
      ))}
      <h2>Разом: {totalPrice} €</h2>
    </div>
  );
}
