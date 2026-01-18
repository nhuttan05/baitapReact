import React from 'react';
import './Button.css';

const Button = ({ type, text, onClick }) => {
  const buttonClass = `btn btn-${type || 'primary'}`;

  return (
    <button className={buttonClass} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;