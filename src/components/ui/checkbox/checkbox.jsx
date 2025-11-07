import styles from './checkbox.module.scss';

const Checkbox = ({ name, label, error, required, ...props }) => {
  const showError = Boolean(error);

  return (
    <div className={styles.checkbox}>
        <input
          type="checkbox"
          name={name}
          className={`${styles.checkbox__input} 
            ${showError ? styles['checkbox__input--error'] : ''
            
          }`}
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