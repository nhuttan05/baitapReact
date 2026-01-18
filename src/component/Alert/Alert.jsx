import React, { useState } from 'react';
import './Alert.css';
import Button from '../Button/Button';

const Alert = () => {
  const [type, setType] = useState('success');

  const handleTypeChange = (newType) => {
    setType(newType);
  };

  return (
    <div className="alert-container">
      <div className={`alert-box alert-${type}`}>
        {type === 'success' && "Chúc mừng! Bạn đã thao tác thành công."}
        {type === 'warning' && "Cảnh báo! Vui lòng kiểm tra lại thông tin."}
        {type === 'error' && "Lỗi! Đã có sự cố xảy ra hệ thống."}
      </div>

      <div className="button-group">
        <Button 
          type="success" 
          text="Success" 
          onClick={() => handleTypeChange('success')} 
        />
        <Button 
          type="primary" 
          text="Warning" 
          onClick={() => handleTypeChange('warning')} 
        />
        <Button 
          type="danger" 
          text="Error" 
          onClick={() => handleTypeChange('error')} 
        />
      </div>
    </div>
  );
};

export default Alert;