import React from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      placeholder="Tìm kiếm sản phẩm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: 6, width: 240 }}
    />
  );
};

export default SearchBar;
