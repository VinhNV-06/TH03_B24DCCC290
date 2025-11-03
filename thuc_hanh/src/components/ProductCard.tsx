import React from "react";
import { Product } from "../types";
import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    dispatch({ type: "DELETE", payload: { id: product.id } });
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      {product.anh && (
        <img
          src={product.anh}
          alt={product.ten}
          style={{ width: 120, height: 80, objectFit: "cover" }}
        />
      )}
      <h3 style={{ margin: "8px 0" }}>{product.ten}</h3>
      <p style={{ margin: 0 }}>{product.gia.toLocaleString()}₫</p>
      <p style={{ margin: 0, fontStyle: "italic" }}>{product.danhMuc}</p>
      <p style={{ marginTop: 8 }}>{product.moTa}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link to={`/products/${product.id}`}>Xem</Link>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
