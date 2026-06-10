import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

export default function OrderDetailsPage() {
  const { id } = useParams();

  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      });
  }, [id]);

  return (
    <div>
      <h1>Замовлення #{id}</h1>

      {items.map((item) => (
        <div key={item.id}>
          <img src={item.image_url} alt={item.name} width="80" />

          <h3>{item.name}</h3>

          <p>Кількість: {item.quantity}</p>

          <p>Ціна: {item.price} €</p>
        </div>
      ))}
    </div>
  );
}
