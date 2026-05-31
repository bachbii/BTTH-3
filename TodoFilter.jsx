import React from "react";

// Component bo loc cac cong viec
function TodoFilter({ filter, setFilter }) {
  const categories = [
    { key: "all", label: "Tất cả" },
    { key: "active", label: "Chưa làm" },
    { key: "completed", label: "Đã xong" }
  ];

  return (
    <div className="todo-filter-container">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => setFilter(cat.key)}
          className={`filter-btn ${filter === cat.key ? "active" : ""}`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
