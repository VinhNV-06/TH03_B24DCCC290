import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useProducts();
  const navigate = useNavigate();
  const product = state.products.find((p) => p.id === id);

  if (!product) return <div>Không tìm thấy sản phẩm</div>;

  return (
    <div>
      <button onClick={() => navigate(-1)}>Quay lại</button>
      <h2>{product.ten}</h2>
      {product.anh && (
        <img src={product.anh} alt={product.ten} style={{ width: 240 }} />
      )}
      <p>Giá: {product.gia.toLocaleString()}₫</p>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
    </div>
  );
};

export default ProductDetail;
