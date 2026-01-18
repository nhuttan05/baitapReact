import React from 'react';
import './LoginForm.css';
import Button from '../Button/Button';

const LoginForm = () => {
  const handleLogin = (e) => {
    e.preventDefault();
    alert("Hệ thống đang xác thực tài khoản của bạn...");
  };

  return (
    <div className="login-wrapper">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>ĐĂNG NHẬP</h2>
        
        <div className="form-group">
          <label>Tên đăng nhập</label>
          <input 
            type="text" 
            placeholder="Nhập username..." 
            required 
          />
        </div>

        <div className="form-group">
          <label>Mật khẩu</label>
          <input 
            type="password" 
            placeholder="Nhập mật khẩu..." 
            required 
          />
        </div>

        <div className="login-button-container">
          <Button type="primary" text="Đăng nhập ngay" />
        </div>
      </form>
    </div>
  );
};

export default LoginForm;