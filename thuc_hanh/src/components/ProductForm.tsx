import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { Product, Category } from "../types";

const categories: Category[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

type FormValues = Omit<Product, "id">;

const validate = (vals: FormValues) => {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!vals.ten || vals.ten.trim().length < 3)
    errors.ten = "Tên sản phẩm tối thiểu 3 ký tự";
  if (vals.gia === undefined || Number.isNaN(vals.gia) || vals.gia <= 0)
    errors.gia = "Giá phải là số dương";
  if (!Number.isInteger(vals.soLuong) || vals.soLuong <= 0)
    errors.soLuong = "Số lượng phải là số nguyên dương";
  if (!vals.danhMuc) errors.danhMuc = "Phải chọn danh mục";
  return errors;
};

const ProductForm: React.FC<{ mode: "add" | "edit" }> = ({ mode }) => {
  const { state, dispatch } = useProducts();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const existing =
    mode === "edit" ? state.products.find((p) => p.id === id) : undefined;

  const [vals, setVals] = useState<FormValues>({
    ten: "",
    danhMuc: "Điện tử",
    gia: 0,
    soLuong: 1,
    moTa: "",
    anh: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});

  useEffect(() => {
    if (mode === "edit" && existing) {
      setVals({
        ten: existing.ten,
        danhMuc: existing.danhMuc,
        gia: existing.gia,
        soLuong: existing.soLuong,
        moTa: existing.moTa ?? "",
        anh: existing.anh ?? "",
      });
    }
  }, [existing, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(vals);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (mode === "add") {
      dispatch({ type: "ADD", payload: vals });
      navigate("/");
    } else if (mode === "edit" && existing) {
      dispatch({ type: "UPDATE", payload: { id: existing.id, ...vals } });
      navigate(`/products/${existing.id}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 640,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <label>
        Tên sản phẩm
        <input
          value={vals.ten}
          onChange={(e) => setVals({ ...vals, ten: e.target.value })}
        />
        {errors.ten && <div style={{ color: "red" }}>{errors.ten}</div>}
      </label>

      <label>
        Danh mục
        <select
          value={vals.danhMuc}
          onChange={(e) =>
            setVals({ ...vals, danhMuc: e.target.value as Category })
          }
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.danhMuc && <div style={{ color: "red" }}>{errors.danhMuc}</div>}
      </label>

      <label>
        Giá
        <input
          type="number"
          value={String(vals.gia)}
          onChange={(e) => setVals({ ...vals, gia: Number(e.target.value) })}
        />
        {errors.gia && <div style={{ color: "red" }}>{errors.gia}</div>}
      </label>

      <label>
        Số lượng
        <input
          type="number"
          value={String(vals.soLuong)}
          onChange={(e) =>
            setVals({ ...vals, soLuong: Number(e.target.value) })
          }
        />
        {errors.soLuong && <div style={{ color: "red" }}>{errors.soLuong}</div>}
      </label>

      <label>
        Mô tả
        <textarea
          value={vals.moTa}
          onChange={(e) => setVals({ ...vals, moTa: e.target.value })}
        />
      </label>

      <label>
        Ảnh (URL)
        <input
          value={vals.anh}
          onChange={(e) => setVals({ ...vals, anh: e.target.value })}
        />
      </label>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit">{mode === "add" ? "Thêm" : "Cập nhật"}</button>
        <button type="button" onClick={() => navigate(-1)}>
          Hủy
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
