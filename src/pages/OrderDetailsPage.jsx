import { useEffect, useState } from "react";
import "./OrderDetailsPage.css";

import { useParams } from "react-router-dom";

export default function OrderDetailsPage() {
  const { id } = useParams();

  const [items, setItems] = useState([]);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    fetch(`http://localhost:3000/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      });
  }, [id]);

  return (
    <div className="order-details-page">
      <h1>Замовлення #{id}</h1>
      <div className="order-items">
        {items.map((item) => (
          <div className="order-item" key={item.id}>
            <img src={item.image_url} alt={item.name} />

            <div className="order-item-info">
              <h3>{item.name}</h3>

              <p>Кількість: {item.quantity}</p>

              <p>Ціна: {item.price} €</p>
            </div>
          </div>
        ))}
        <div className="order-summary">Разом: {totalPrice.toFixed(2)} €</div>
      </div>
    </div>
  );
}
