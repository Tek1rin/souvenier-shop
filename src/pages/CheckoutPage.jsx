import { useState, useContext } from "react";

import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import "./CheckoutPage.css";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const { cart, setCart } = useContext(CartContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    city: "",
    address: "",
    comment: "",
  });

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submitOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await fetch("http://localhost:3000/orders", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          userId: user?.id || null,

          items: cart,

          totalPrice,

          ...formData,
        }),
      });

      const order = await res.json();

      alert(`Замовлення #${order.id} створено`);

      setCart([]);

      localStorage.removeItem("cart");

      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-form">
        <h1>Оформлення замовлення</h1>

        <input
          placeholder="Ім'я"
          value={formData.firstName}
          onChange={(e) =>
            setFormData({
              ...formData,
              firstName: e.target.value,
            })
          }
        />

        <input
          placeholder="Прізвище"
          value={formData.lastName}
          onChange={(e) =>
            setFormData({
              ...formData,
              lastName: e.target.value,
            })
          }
        />

        <input
          placeholder="Телефон"
          value={formData.phone}
          onChange={(e) =>
            setFormData({
              ...formData,
              phone: e.target.value,
            })
          }
        />

        <input
          placeholder="Місто"
          value={formData.city}
          onChange={(e) =>
            setFormData({
              ...formData,
              city: e.target.value,
            })
          }
        />

        <input
          placeholder="Адреса доставки"
          value={formData.address}
          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value,
            })
          }
        />

        <textarea
          placeholder="Коментар до замовлення"
          value={formData.comment}
          onChange={(e) =>
            setFormData({
              ...formData,
              comment: e.target.value,
            })
          }
        />

        <button className="place-order-btn" onClick={submitOrder}>
          Оформити замовлення
        </button>
      </div>

      <div className="checkout-summary">
        <h2>Ваше замовлення</h2>

        {cart.map((item) => (
          <div key={item.id} className="checkout-item">
            <img
              src={item.image_url}
              alt={item.name}
              className="checkout-item-image"
            />

            <div className="checkout-item-info">
              <h4>{item.name}</h4>

              <p>
                {item.price} € × {item.quantity}
              </p>
            </div>

            <div className="checkout-item-total">
              {item.price * item.quantity} €
            </div>
          </div>
        ))}

        <div className="checkout-total">Разом: {totalPrice} €</div>
      </div>
    </div>
  );
}
