import React from 'react';
import styles from './input.module.scss';

const Input = ({ label, type = 'text', name, required, ...props }) => {

  const showRequiredDot = required; 

  return (
    <div className={styles.input}>
      {label && (
        <label htmlFor={name} className={styles.input__label}>
          {label}
          {required}
        </label>
      )}
      <div className={styles.input__wrapper}>
        <input
          id={name}
          type={type}
          name={name}
          className={styles.input__field}
          placeholder='Thomas'
          required={required}
          {...props}
        />
        {showRequiredDot && <span className={styles.input__requiredDot}></span>}
      </div>
    </div>
  );
};

export default Input;