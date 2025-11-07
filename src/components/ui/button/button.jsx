import styles from './button.module.scss';

const Button = ({ type = 'button', disabled = false, children, onClick, className = '' }) => {
  
  const buttonClass = [
    styles['button'],
    disabled ? styles['button--disabled'] : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;