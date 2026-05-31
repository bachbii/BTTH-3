import React from "react";

// Card hien thi thong tin san pham - dung cho Tier 3
function ProductCard({ name, price, image }) {
  // Ham khi click vao nut mua hang
  const handleAddToCart = () => {
    alert(`Đã thêm sản phẩm "${name}" vào giỏ hàng thành công!`);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
      </div>
      <div className="product-info-body">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price}đ</p>
        <button className="btn-buy" onClick={handleAddToCart}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
