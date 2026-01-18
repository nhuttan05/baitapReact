import React from 'react';
import './App.css';
import Alert from './component/Alert/Alert';
import LoginForm from './component/LoginForm/LoginForm';
import ProductCard from './component/Product/ProductCard';

function App() {
  const listProducts = [
    { id: 1, name: "Laptop Gaming Nitro 5", price: "18.500.000đ", img: "https://picsum.photos/seed/1/250/200" },
    { id: 2, name: "Macbook Air M2", price: "24.900.000đ", img: "https://picsum.photos/seed/2/250/200" },
    { id: 3, name: "iPhone 15 Pro", price: "27.500.000đ", img: "https://picsum.photos/seed/3/250/200" },
    { id: 4, name: "Bàn phím Cơ AKKO", price: "1.200.000đ", img: "https://picsum.photos/seed/4/250/200" },
    { id: 5, name: "Chuột Logitech", price: "800.000đ", img: "https://picsum.photos/seed/5/250/200" },
    { id: 6, name: "Tai nghe Sony", price: "3.500.000đ", img: "https://picsum.photos/seed/6/250/200" },
  ];

  return (
    <div className="app-container">
      {/* Căn giữa Alert */}
      <Alert />

      {/* Căn giữa Form đăng nhập */}
      <LoginForm />

      {/* Tiêu đề danh sách */}
      <h2 className="list-title">Danh sách sản phẩm</h2>

      {/* Grid sản phẩm tự động thay đổi số cột (Bài 5) */}
      <div className="product-grid">
        {listProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            {...product} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;