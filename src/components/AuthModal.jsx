import { useState } from "react";

import "./AuthModal.css";

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const register = async () => {
    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(registerData),
      });

      await res.json();

      alert("Реєстрація успішна");

      setIsLogin(true);
    } catch (err) {
      console.error(err);
    }
  };

  const login = async () => {
    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);

        return;
      }

      localStorage.setItem("user", JSON.stringify(data));

      onClose();

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {isLogin ? (
          <>
            <h2>Авторизація</h2>

            <input
              className="auth-input"
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  email: e.target.value,
                })
              }
            />

            <input
              className="auth-input"
              type="password"
              placeholder="Пароль"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
            />

            <button className="auth-btn" onClick={login}>
              Увійти
            </button>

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

            <input
              className="auth-input"
              type="text"
              placeholder="Логін"
              value={registerData.username}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  username: e.target.value,
                })
              }
            />

            <input
              className="auth-input"
              type="email"
              placeholder="Електронна пошта"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  email: e.target.value,
                })
              }
            />

            <input
              className="auth-input"
              type="password"
              placeholder="Пароль"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  password: e.target.value,
                })
              }
            />

            <button className="auth-btn" onClick={register}>
              Зареєструватися
            </button>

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
