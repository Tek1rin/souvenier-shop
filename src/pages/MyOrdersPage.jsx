import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user);

  useEffect(() => {
    fetch(`http://localhost:3000/orders/user/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
      });
  }, []);

  return (
    <div>
      <h1>Мої замовлення</h1>

      {orders.map((order) => (
        <div key={order.id}>
          <h3>Замовлення #{order.id}</h3>

          <p>Статус: {order.status}</p>

          <p>Сума: {order.total_price} €</p>

          <Link to={`/profile/orders/${order.id}`}>Переглянути</Link>
        </div>
      ))}
    </div>
  );
}
