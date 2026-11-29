import { useState, useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import "./CheckoutPage.css";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const { cart, setCart } = useContext(CartContext);

  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("checkoutData");

    return saved
      ? JSON.parse(saved)
      : {
          firstName: "",
          lastName: "",
          phone: "",
          city: "",
          address: "",
          comment: "",
        };
  });

  useEffect(() => {
    localStorage.setItem("checkoutData", JSON.stringify(formData));
  }, [formData]);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submitOrder = async () => {
    if (cart.length === 0) {
      alert("Ваш кошик порожній");

      return;
    }

    if (
      !formData.firstName.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      alert("Заповніть ім'я, телефон та адресу доставки");

      return;
    }

    const cleanPhone = formData.phone.replace(/[\s()-]/g, "");

    const phoneRegex = /^(\+380|380|0)\d{9}$/;

    if (!phoneRegex.test(cleanPhone)) {
      alert("Введіть коректний номер телефону");

      return;
    }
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

      setCart([]);

      navigate(`/order-success?id=${order.id}`);

      localStorage.removeItem("cart");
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
          type="tel"
          placeholder="+380671234567"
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
                {item.price} ₴ × {item.quantity}
              </p>
            </div>

            <div className="checkout-item-total">
              {item.price * item.quantity} ₴
            </div>
          </div>
        ))}

        <div className="checkout-total">Разом: {totalPrice} ₴</div>
      </div>
    </div>
  );
}
