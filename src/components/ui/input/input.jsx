import styles from './input.module.scss';

const Input = ({ label, type = 'text', name, error, required, ...props }) => {

  const showRequiredDot = required;
  const showError = Boolean(error);
  const isNotEmpty = props.value && props.value !== ''; 

  return (
    <div className={`${styles['input']} ${showError ? styles['input--error'] : ''}`}>
      {label && (
        <label htmlFor={name} className={styles['input__label']}>
          {label}
        </label>
      )}
      <div className={styles['input__wrapper']}>
        <input
          id={name}
          type={type}
          name={name}
          className={styles['input__field']}
          placeholder='Thomas'
          required={required}
          {...props}
        />
        {isNotEmpty && (
          <div 
            className={styles['input__clear']}
            onClick={(e) => {
              e.stopPropagation();
              props.onChange?.({ target: { name, value: '' } });
            }}
          >
          </div>
        )}
        {showRequiredDot && <span className={styles['input__require-dot']}></span>}
      </div>
      <div className={`${styles['input__error']} ${showError ? styles['input__error--active'] : ''}`}>
        {error}
      </div>
    </div>
  );
};

export default Input;