import "./HomePage.css";
import BestSellersSlider from "../components/BestSellersSlider";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="page-wrapper">
      <div className="banner">
        <div className="banner-big">
          <img src="/banner1.jpg" />
        </div>

        <div className="banner-small">
          <img src="/banner2.jpg" />
        </div>
      </div>

      <div className="best-sellers">
        <h2>Хіти продажів</h2>

        <BestSellersSlider products={products}></BestSellersSlider>
      </div>
    </div>
  );
}
