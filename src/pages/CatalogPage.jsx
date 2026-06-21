import { useEffect, useState } from "react";

import FiltersSidebar from "../components/FiltersSidebar";
import ProductsGrid from "../components/ProductsGrid";
import { useSearch } from "../context/SearchContext";
import { useSearchParams } from "react-router-dom";

import "./CatalogPage.css";

export default function CatalogPage() {
  const [products, setProducts] = useState([]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const [minPrice, setMinPrice] = useState("");

  const [maxPrice, setMaxPrice] = useState("");

  const { searchQuery, setSearchQuery } = useSearch();

  const [searchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromUrl ? Number(categoryFromUrl) : "",
  );

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "" ||
      product.category_id === Number(selectedCategory);

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice =
      (minPrice === "" || product.price >= Number(minPrice)) &&
      (maxPrice === "" || product.price <= Number(maxPrice));

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="container">
      <div className="catalog-page">
        <FiltersSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />

        {filteredProducts.length === 0 ? (
          <div className="empty-results">
            <h2>🔍 Товарів не знайдено</h2>

            <p>Спробуйте змінити параметри пошуку</p>
          </div>
        ) : (
          <ProductsGrid products={filteredProducts} />
        )}
      </div>
    </div>
  );
}
