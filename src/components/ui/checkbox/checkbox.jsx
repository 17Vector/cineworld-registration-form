import React from 'react';
import styles from './checkbox.module.scss';

const Checkbox = ({ name, label, required, ...props }) => {
  return (
    <div className={styles.checkbox}>
        <input
          type="checkbox"
          name={name}
          className={styles.checkbox__input}
          required={required}
          {...props}
        />
        <label className={styles.checkbox__text}>
          {label}
        </label>
    </div>
  );
};

export default Checkbox;