import { Navigate, useNavigate, Link } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    return <Navigate to="/" />;
  }

  const logout = () => {
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div>
      <h1>Мій профіль</h1>

      <p>
        <strong>Логін:</strong> {user.username}
      </p>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <Link to="/profile/orders" className="profile-btn">
        Мої замовлення
      </Link>

      <button className="logout-btn" onClick={logout}>
        Вийти
      </button>
    </div>
  );
}
