import React from "react";
import { Category } from "../types";

interface Props {
  category: string;
  minPrice?: number;
  maxPrice?: number;
  onCategoryChange: (c: string) => void;
  onMinChange: (v?: number) => void;
  onMaxChange: (v?: number) => void;
}

const categories: (Category | "Tất cả")[] = [
  "Tất cả",
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

const Filter: React.FC<Props> = ({
  category,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinChange,
  onMaxChange,
}) => {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <label>
        Lọc theo danh mục:
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label>
        Min:
        <input
          type="number"
          style={{ width: 100, marginLeft: 6 }}
          value={minPrice ?? ""}
          onChange={(e) =>
            onMinChange(e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </label>

      <label>
        Max:
        <input
          type="number"
          style={{ width: 100, marginLeft: 6 }}
          value={maxPrice ?? ""}
          onChange={(e) =>
            onMaxChange(e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </label>
    </div>
  );
};

export default Filter;
