import React from "react";

// Component hien thi nhan gia san pham
function PriceTag({ originalPrice, salePrice }) {
  // Tinh phan tram giam gia (neu co)
  const percentDiscount = Math.round(((originalPrice - salePrice) / originalPrice) * 100);

  return (
    <div className="price-tag-container">
      <span className="price-sale">{salePrice.toLocaleString()} đ</span>
      <span className="price-original">{originalPrice.toLocaleString()} đ</span>
      {percentDiscount > 0 && (
        <span className="discount-badge">-{percentDiscount}%</span>
      )}
    </div>
  );
}

export default PriceTag;
