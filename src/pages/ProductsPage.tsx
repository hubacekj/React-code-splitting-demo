import { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Low Stock" | "Out of Stock";
  image: string;
}

const initialProducts: Product[] = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 79.99, stock: 142, status: "Active", image: "\uD83C\uDFA7" },
  { id: 2, name: "USB-C Hub 7-in-1", category: "Accessories", price: 49.99, stock: 8, status: "Low Stock", image: "\uD83D\uDD0C" },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 129.99, stock: 56, status: "Active", image: "\u2328\uFE0F" },
  { id: 4, name: "Ergonomic Mouse", category: "Accessories", price: 59.99, stock: 203, status: "Active", image: "\uD83D\uDDB1\uFE0F" },
  { id: 5, name: 'Monitor 27"', category: "Electronics", price: 449.99, stock: 31, status: "Active", image: "\uD83D\uDDA5\uFE0F" },
  { id: 6, name: "Laptop Stand", category: "Accessories", price: 34.99, stock: 0, status: "Out of Stock", image: "\uD83D\uDCBB" },
  { id: 7, name: "Webcam HD 1080p", category: "Electronics", price: 69.99, stock: 87, status: "Active", image: "\uD83D\uDCF7" },
  { id: 8, name: "Desk Pad XL", category: "Accessories", price: 24.99, stock: 321, status: "Active", image: "\uD83D\uDDC2\uFE0F" },
];

const statusBadge: Record<Product["status"], string> = {
  Active: "badge-success",
  "Low Stock": "badge-warning",
  "Out of Stock": "badge-error",
};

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
          placeholder="Search products\u2026"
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
                  <span className={`badge ${statusBadge[p.status]}`}>{p.status}</span>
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
