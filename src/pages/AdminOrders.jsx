import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { Navigate } from "react-router-dom";

export default function AdminOrders() {
  const user = JSON.parse(localStorage.getItem("user"));

  const statusLabels = {
    new: "🟡 Нове",
    processing: "🔵 В обробці",
    shipped: "🟣 Відправлено",
    completed: "🟢 Завершено",
  };

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
      });
  }, []);

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  const updateStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:3000/orders/${id}/status`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          status,
        }),
      });

      setOrders(
        orders.map((order) =>
          order.id === id
            ? {
                ...order,
                status,
              }
            : order,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Управління замовленнями</h1>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Користувач</th>
              <th>Сума</th>
              <th>Статус</th>
              <th>Дата</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>

                <td>{order.email || "Гість"}</td>

                <td>{order.total_price} €</td>

                <td>
                  <select
                    className={`status-select ${order.status}`}
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    <option value="new">{statusLabels.new}</option>

                    <option value="processing">
                      {statusLabels.processing}
                    </option>

                    <option value="shipped">{statusLabels.shipped}</option>

                    <option value="completed">{statusLabels.completed}</option>
                  </select>
                </td>

                <td>{new Date(order.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
