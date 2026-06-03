import AdminSidebar from "../components/AdminSidebar";
import { useEffect, useState } from "react";
import "./Admin.css";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Управління товарами</h1>

        <button>Додати товар</button>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Назва</th>
              <th>Ціна</th>
              <th>Залишок</th>
              <th>Дії</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>

                <td>{product.name}</td>

                <td>{product.price}</td>

                <td>{product.stock_quantity}</td>

                <td>✏️ 🗑️</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
