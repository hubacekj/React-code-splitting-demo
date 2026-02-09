import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 79.99, stock: 142, status: "Active", image: "🎧" },
  { id: 2, name: "USB-C Hub 7-in-1", category: "Accessories", price: 49.99, stock: 8, status: "Low Stock", image: "🔌" },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 129.99, stock: 56, status: "Active", image: "⌨️" },
  { id: 4, name: "Ergonomic Mouse", category: "Accessories", price: 59.99, stock: 203, status: "Active", image: "🖱️" },
  { id: 5, name: "4K Monitor 27\"", category: "Electronics", price: 449.99, stock: 31, status: "Active", image: "🖥️" },
  { id: 6, name: "Laptop Stand", category: "Accessories", price: 34.99, stock: 0, status: "Out of Stock", image: "💻" },
  { id: 7, name: "Webcam HD 1080p", category: "Electronics", price: 69.99, stock: 87, status: "Active", image: "📷" },
  { id: 8, name: "Desk Pad XL", category: "Accessories", price: 24.99, stock: 321, status: "Active", image: "🗂️" },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", ...new Set(initialProducts.map((p) => p.category))];

  const filtered = initialProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Products</h1>
          <p className="text-muted">{initialProducts.length} products in catalog</p>
        </div>
        <button className="btn btn-primary">+ Add Product</button>
      </header>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input"
        />
        <div className="btn-group">
          {categories.map((c) => (
            <button
              key={c}
              className={`btn btn-sm ${categoryFilter === c ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setCategoryFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 50 }}></th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td style={{ fontSize: "1.5rem", textAlign: "center" }}>{p.image}</td>
                <td className="font-medium">{p.name}</td>
                <td className="text-muted">{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>
                  <span className={`badge badge-${p.status === "Active" ? "success" : p.status === "Low Stock" ? "warning" : "error"}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center text-muted" style={{ padding: "2rem" }}>
                  No products match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
