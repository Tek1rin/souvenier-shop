import AdminSidebar from "../components/AdminSidebar";
import "./Admin.css";

export default function AdminUsers() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Користувачі</h1>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Логін</th>
              <th>Email</th>
              <th>Роль</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>1</td>
              <td>admin</td>
              <td>admin@souvenirshop.ua</td>
              <td>admin</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
