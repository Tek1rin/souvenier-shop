import "./FiltersSidebar.css";

export default function FiltersSidebar({
  selectedCategory,

  setSelectedCategory,

  searchQuery,

  setSearchQuery,
}) {
  return (
    <aside className="filters-sidebar">
      <h2>Фільтри</h2>

      <input
        type="text"
        placeholder="Пошук..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="filters-group">
        <label>
          <input
            type="radio"
            checked={selectedCategory === ""}
            onChange={() => setSelectedCategory("")}
          />
          Усі
        </label>

        <label>
          <input
            type="radio"
            checked={selectedCategory === "Магніти"}
            onChange={() => setSelectedCategory("Магніти")}
          />
          Магніти
        </label>

        <label>
          <input
            type="radio"
            checked={selectedCategory === "Горнятка"}
            onChange={() => setSelectedCategory("Горнятка")}
          />
          Горнятка
        </label>
      </div>
    </aside>
  );
}
