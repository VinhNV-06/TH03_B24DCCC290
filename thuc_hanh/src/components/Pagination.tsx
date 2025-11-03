import React from "react";

interface Props {
  current: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}

const Pagination: React.FC<Props> = ({ current, totalPages, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div
      style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 12 }}
    >
      <button
        onClick={() => onPageChange(Math.max(1, current - 1))}
        disabled={current === 1}
      >
        « Trước
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          style={{ fontWeight: p === current ? "bold" : "normal" }}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(totalPages, current + 1))}
        disabled={current === totalPages}
      >
        Tiếp »
      </button>
    </div>
  );
};

export default Pagination;
