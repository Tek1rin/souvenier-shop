import { useState } from "react";

import "./AuthModal.css";

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {isLogin ? (
          <>
            <h2>Авторизація</h2>

            <input type="email" placeholder="Email" />

            <input type="password" placeholder="Пароль" />

            <button>Увійти</button>

            <p>
              Немає акаунта?
              <button className="switch-btn" onClick={() => setIsLogin(false)}>
                Зареєструватися
              </button>
            </p>
          </>
        ) : (
          <>
            <h2>Реєстрація</h2>

            <input type="text" placeholder="Ім'я" />

            <input type="text" placeholder="Прізвище" />

            <input type="tel" placeholder="Номер телефону" />

            <input type="text" placeholder="Адреса" />

            <input type="email" placeholder="Електронна пошта" />

            <input type="password" placeholder="Пароль" />

            <button>Зареєструватися</button>

            <p>
              Вже є акаунт?
              <button className="switch-btn" onClick={() => setIsLogin(true)}>
                Увійти
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
