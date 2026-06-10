import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import "./Admin.css";

export default function AdminUsers() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  const changeRole = async (id, role) => {
    try {
      const newRole = role === "admin" ? "user" : "admin";

      const res = await fetch(`http://localhost:3000/users/${id}/role`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          role: newRole,
        }),
      });

      const updatedUser = await res.json();

      setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    const confirmed = window.confirm("Видалити користувача?");

    if (!confirmed) return;

    try {
      await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE",
      });

      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Користувачі</h1>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Логін</th>
              <th>Email</th>
              <th>Роль</th>
              <th>Дата створення</th>
              <th>Дії</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>

                <td>{user.username}</td>

                <td>{user.email}</td>

                <td>{user.role}</td>

                <td>{new Date(user.created_at).toLocaleDateString()}</td>

                <td>
                  <button onClick={() => changeRole(user.id, user.role)}>
                    ✏️
                  </button>

                  <button onClick={() => deleteUser(user.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
