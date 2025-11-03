import React from 'react';
import styles from './form-row.module.scss';

const FormRow = ({ children, className = '' }) => {
  const combinedClassName = [styles.formRow, className].filter(Boolean).join(' ');

  return (
    <div className={combinedClassName}>
      {children}
    </div>
  );
};

export default FormRow;