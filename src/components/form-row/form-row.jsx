import styles from './form-row.module.scss';

const FormRow = ({ children, className = '' }) => {
  const combinedClassName = [styles['form-row'], className].filter(Boolean).join(' ');

  return (
    <div className={combinedClassName}>
      {children}
    </div>
  );
};

export default FormRow;