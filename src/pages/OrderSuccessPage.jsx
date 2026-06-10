import { Link, useSearchParams } from "react-router-dom";

import "./OrderSuccessPage.css";

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();

  const orderId = searchParams.get("id");

  return (
    <div className="order-success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Дякуємо за замовлення!</h1>

        <p>Ваше замовлення успішно створено.</p>

        {orderId && (
          <p className="order-number">Номер замовлення: #{orderId}</p>
        )}

        <Link to="/" className="back-home-btn">
          Повернутися до каталогу
        </Link>
      </div>
    </div>
  );
}
