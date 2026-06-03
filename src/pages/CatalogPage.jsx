import { useEffect, useState } from "react";

import FiltersSidebar from "../components/FiltersSidebar";
import ProductsGrid from "../components/ProductsGrid";

import "./CatalogPage.css";

export default function CatalogPage() {
  // Все товары
  const [products, setProducts] = useState([]);

  // Выбранная категория
  const [selectedCategory, setSelectedCategory] = useState("");

  // Поисковый запрос
  const [searchQuery, setSearchQuery] = useState("");

  // Загрузка товаров
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Фильтрация товаров
  const filteredProducts = products.filter((product) => {
    // Фильтр по категории
    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;

    // Фильтр по поиску
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container">
      <div className="catalog-page">
        <FiltersSidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <ProductsGrid products={filteredProducts} />
      </div>
    </div>
  );
}
