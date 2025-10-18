import React from "react";

function ServiceCategories({ onSelectCategory }) {
  const cats = [
    { key: "Farmer", label: "Farming & Agriculture", icon: "🌾" },
    { key: "Student", label: "Education & Scholarships", icon: "🎓" },
    { key: "Entrepreneur", label: "Startups & Business", icon: "🚀" },
    { key: "Senior", label: "Senior Citizens", icon: "👵" },
    { key: "Women", label: "Women Welfare", icon: "♀️" }
  ];

  return (
    <section style={{ marginTop: 18 }} aria-label="service-categories">
      <h3>Service Categories</h3>
      <div className="categories">
        {cats.map((c) => (
          <button
            key={c.key}
            className="category-card"
            onClick={() => onSelectCategory && onSelectCategory(c.key)}
            title={c.label}
          >
            <div className="cat-icon">{c.icon}</div>
            <div className="cat-label">{c.label}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ServiceCategories;
