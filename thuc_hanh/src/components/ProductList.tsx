import React, { useMemo, useState, useEffect } from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import Filter from "./Filter";
import Pagination from "./Pagination";

const ITEMS_PER_PAGE = 6;

const ProductList: React.FC = () => {
  const { state } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let items = state.products;
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      items = items.filter((p) => p.ten.toLowerCase().includes(s));
    }
    if (category !== "Tất cả")
      items = items.filter((p) => p.danhMuc === category);
    if (minPrice !== undefined) items = items.filter((p) => p.gia >= minPrice);
    if (maxPrice !== undefined) items = items.filter((p) => p.gia <= maxPrice);
    return items;
  }, [state.products, search, category, minPrice, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const paged = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
        />
        <Filter
          category={category}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onCategoryChange={(c) => {
            setCategory(c);
            setPage(1);
          }}
          onMinChange={(v) => {
            setMinPrice(v);
            setPage(1);
          }}
          onMaxChange={(v) => {
            setMaxPrice(v);
            setPage(1);
          }}
        />
      </div>

      <p>
        Tổng số sản phẩm: {filtered.length}. Trang: {page}/{totalPages}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
        }}
      >
        {paged.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination
        current={page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
};

export default ProductList;
