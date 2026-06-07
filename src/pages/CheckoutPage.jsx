import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import "./CheckoutPage.css";

export default function CheckoutPage() {
  const { cart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="checkout-page">
      <div className="checkout-form">
        <h1>Оформлення замовлення</h1>

        <input placeholder="Ім'я" />

        <input placeholder="Прізвище" />

        <input placeholder="Телефон" />

        <input placeholder="Email" />

        <input placeholder="Місто" />

        <input placeholder="Адреса доставки" />

        <textarea placeholder="Коментар до замовлення" />

        <button className="place-order-btn">Оформити замовлення</button>
      </div>

      <div className="checkout-summary">
        <h2>Ваше замовлення</h2>

        {cart.map((item) => (
          <div key={item.id} className="checkout-item">
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>{item.price * item.quantity} €</span>
          </div>
        ))}

        <div className="checkout-total">Разом: {totalPrice} €</div>
      </div>
    </div>
  );
}
