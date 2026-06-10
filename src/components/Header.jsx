import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Header.css";
import AuthModal from "./AuthModal";

export default function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const { cart } = useContext(CartContext);

  const cartCount = cart.length;

  const user = JSON.parse(localStorage.getItem("user"));

  const navigate = useNavigate();

  const handleProfileClick = () => {
    if (user) {
      navigate("/profile");
    } else {
      setIsAuthOpen(true);
    }
  };

  return (
    <div className="page-wrapper">
      <header className="header">
        <nav className="topnav">
          <div className="nav-left">
            <Link to="/">
              {" "}
              <img className="nav-logo" src="logo-grey.png" alt="Головна" />
            </Link>
          </div>

          <div className="nav-center">
            <input type="text" placeholder="Search..." />
          </div>

          <div className="nav-right">
            <Link to="/catalog">
              <img className="nav-icon" src="catalog.png" alt="Каталог" />
            </Link>

            <Link to="/cart">
              <img className="nav-icon" src="cart.png" alt="Кошик" />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            <button onClick={handleProfileClick}>
              <img className="nav-icon" src="profile.png" alt="Профіль" />
            </button>
          </div>
        </nav>

        <div className="categories-bar">
          <div className="category-item">
            <Link to="/catalog">Значки</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Брелоки</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Магніти</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Чашки</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Келихи</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Термокухлі</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Стікери</Link>
          </div>
          <div className="category-item">
            <Link to="/catalog">Фігурки</Link>
          </div>
        </div>
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </header>
    </div>
  );
}
