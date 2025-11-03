import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import ProductForm from "./components/ProductForm";

const App: React.FC = () => {
  return (
    <div style={{ padding: 16 }}>
      <header
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h1 style={{ margin: 0 }}>Quản lý sản phẩm</h1>
        <nav style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <Link to="/">Home</Link>
          <Link to="/add">Thêm sản phẩm</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/add" element={<ProductForm mode="add" />} />
        <Route path="/edit/:id" element={<ProductForm mode="edit" />} />
      </Routes>
    </div>
  );
};

export default App;
