import { useState, useEffect, useRef } from 'react';
import styles from './select.module.scss';

const Select = ({ label, name, options = [], ...props }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLabel = options.find(opt => opt.value === props.value)?.label || '';

  const handleSelect = (value) => {
    props.onChange?.({ target: { name, value } });
    setIsOpen(false);
  };

  return (
    <div className={styles.select} ref={wrapperRef}>
      {label && (
        <label htmlFor={name} className={styles['select__label']}>
          {label}
        </label>
      )}

      <div
        className={styles['select__field']}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={styles['select__value']}>
          {selectedLabel || 'Select...'}
        </span>
        <span className={`${styles['select__arrow']} ${isOpen ? styles['select__arrow--open'] : ''}`}></span>
      </div>
      <ul className={`${styles['select__dropdown']} ${isOpen ? styles['select__dropdown--open'] : ''}`}>
        {options.map(option => (
          <li
            key={option.value}
            className={styles['select__option']}
            onClick={() => handleSelect(option.value)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Select;