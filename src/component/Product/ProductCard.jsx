import React from 'react';
import './ProductCard.css';
import Button from '../Button/Button'; 

const ProductCard = ({ name, price, img }) => {
  const handleAddToCart = () => {
    alert(`Đã thêm sản phẩm: ${name} vào giỏ hàng thành công!`);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={img} alt={name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price}</p>
        <div className="card-actions">
          <Button 
            type="primary" 
            text="Add to cart" 
            onClick={handleAddToCart} 
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;