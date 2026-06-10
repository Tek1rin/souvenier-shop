import { Navigate, useNavigate, Link } from "react-router-dom";
import "./ProfilePage.css";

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
    <div className="profile-page">
      <div className="profile-card">
        <h1>Мій профіль</h1>

        <div className="profile-info">
          <p>
            <strong>Логін:</strong> {user.username}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>

        <div className="profile-actions">
          <Link to="/profile/orders" className="profile-btn">
            Мої замовлення
          </Link>

          <button className="logout-btn" onClick={logout}>
            Вийти
          </button>
        </div>
      </div>
    </div>
  );
}
