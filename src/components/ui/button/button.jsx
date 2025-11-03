import React from 'react';
import styles from './button.module.scss';

const Button = ({ type = 'button', disabled = false, children, onClick, className = '' }) => {
  
  const buttonClass = `${styles.button} ${disabled ? styles.button_disabled : styles.button_default} ${className}`.trim();

  return (
    <button
      type={type}
      className={buttonClass}
      disabled='disabled'
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;