import "./FiltersSidebar.css";

export default function FiltersSidebar({
  categories,
  selectedCategory,
  setSelectedCategory,

  searchQuery,
  setSearchQuery,

  minPrice,
  setMinPrice,

  maxPrice,
  setMaxPrice,
}) {
  return (
    <aside className="filters-sidebar">
      <h2>Фільтри</h2>

      <input
        className="search-input"
        type="text"
        placeholder="Пошук..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="filters-group">
        <h3>Категорії</h3>

        <div className="category-option">
          <label>
            <input
              type="radio"
              checked={selectedCategory === ""}
              onChange={() => setSelectedCategory("")}
            />
            Усі товари
          </label>
        </div>

        {categories.map((category) => (
          <div key={category.id} className="category-option">
            <label>
              <input
                type="radio"
                checked={selectedCategory === String(category.id)}
                onChange={() => setSelectedCategory(String(category.id))}
              />

              {category.name}
            </label>
          </div>
        ))}
      </div>

      <div className="filters-group">
        <h3>Ціна</h3>

        <input
          type="number"
          placeholder="Від"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="До"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
    </aside>
  );
}
