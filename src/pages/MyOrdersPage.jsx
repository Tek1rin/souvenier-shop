import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyOrdersPage.css";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user);

  const statusLabels = {
    new: "🟡 Нове",
    processing: "🔵 В обробці",
    shipped: "🟣 Відправлено",
    completed: "🟢 Завершено",
  };

  useEffect(() => {
    fetch(`http://localhost:3000/orders/user/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
      });
  }, []);

  return (
    <div className="orders-page">
      <h1>Мої замовлення</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-info">
              <h3>Замовлення #{order.id}</h3>

              <p>Статус: {statusLabels[order.status]}</p>

              <p>Сума: {order.total_price} €</p>
            </div>

            <Link className="order-link" to={`/profile/orders/${order.id}`}>
              Переглянути
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
