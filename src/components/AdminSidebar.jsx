import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div className="admin-sidebar">
      <h2>Адмінка</h2>

      <Link to="/admin/products">Товари</Link>

      <Link to="/admin/users">Користувачі</Link>

      <li>
        <Link to="/admin/orders">Замовлення</Link>
      </li>
    </div>
  );
}
