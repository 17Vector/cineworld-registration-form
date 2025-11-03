import React from 'react';
import styles from './select.module.scss';

const Select = ({ label, name, options, ...props }) => {
  return (
    <div className={styles.select}>
      {label && (
        <label htmlFor={name} className={styles.select__label}>
          {label}
        </label>
      )}
      <select id={name} name={name} className={styles.select__field} {...props}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;