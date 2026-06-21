import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Header.css";
import AuthModal from "./AuthModal";
import { useSearch } from "../context/SearchContext";
import GiftAssistant from "./GiftAssistant";

export default function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const { cart } = useContext(CartContext);

  const { searchQuery, setSearchQuery } = useSearch();

  const cartCount = cart.length;

  const [assistantOpen, setAssistantOpen] = useState(false);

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
            <button className="gift-btn" onClick={() => setAssistantOpen(true)}>
              🎁 Підібрати подарунок
            </button>
          </div>

          <div className="nav-center">
            <input
              type="text"
              placeholder="Пошук..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);

                navigate("/catalog");
              }}
            />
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

        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

        {assistantOpen && (
          <div
            className="assistant-overlay"
            onClick={() => setAssistantOpen(false)}
          >
            <div
              className="assistant-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <GiftAssistant onClose={() => setAssistantOpen(false)} />
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
