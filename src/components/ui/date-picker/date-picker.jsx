import {useEffect, useRef } from 'react';
import AirDatepicker from 'air-datepicker';
import localeEn from 'air-datepicker/locale/en';
import 'air-datepicker/air-datepicker.css';
import styles from './date-picker.module.scss';

const DatePicker = ({ label, name, onChange, value, ...props }) => {
  const inputRef = useRef(null);
  const datePickerInstance = useRef(null);
  const overlayRef = useRef(null);

const getScrollbarWidth = () => {
  const outer = document.createElement('div');
  outer.style.visibility = 'hidden';
  outer.style.overflow = 'scroll';
  outer.style.msOverflowStyle = 'scrollbar';
  document.body.appendChild(outer);

  const inner = document.createElement('div');
  outer.appendChild(inner);

  const scrollbarWidth = outer.offsetWidth - inner.offsetWidth;
  document.body.removeChild(outer);

  return scrollbarWidth;
};

const lockScroll = () => {
  const scrollbarWidth = getScrollbarWidth();
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = `${scrollbarWidth}px`;
};

const unlockScroll = () => {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
};

  useEffect(() => {
    const overlay = document.createElement('div');
    overlay.className = 'date-picker-overlay';
    document.body.appendChild(overlay);
    overlayRef.current = overlay;

    datePickerInstance.current = new AirDatepicker(inputRef.current, {
      locale: localeEn,
      firstDay: 1,
      dateFormat: 'dd.MM.yyyy',
      autoClose: false,
      
      position({ $datepicker }) {
        const pointer = $datepicker.querySelector('.air-datepicker--pointer');
        if (pointer) pointer.style.display = 'none';

        setTimeout(() => {
          $datepicker.classList.add('air-datepicker--visible');
          overlay.classList.add('date-picker-overlay--visible');
          lockScroll();
        }, 10);
      },

      onHide({ $datepicker }) {
        overlay.classList.remove('date-picker-overlay--visible');
        unlockScroll();
      },

      onSelect: (dp) => {
        const formattedDate = dp.formattedDate;
        if (inputRef.current) {
          inputRef.current.value = formattedDate;
        }
        console.log('Selected date (formatted):', formattedDate);
        console.log('Selected date (raw):', dp.date);

        if (typeof onChange === 'function') {
          onChange({ target: { name, value: dp.date } });
        }
      },
    });

    return () => {
      if (datePickerInstance.current) {
        datePickerInstance.current.destroy();
      }
      if (overlayRef.current) {
        document.body.removeChild(overlayRef.current);
      } 
    };
  }, [name, onChange]);

  useEffect(() => {
    if (datePickerInstance.current && value) {
      datePickerInstance.current.update({ date: value });
    }
  }, [value]);

  return (
    <div className={styles['date-picker']}>
      {label && (
        <label htmlFor={name} className={styles['date-picker__label']}>
          {label}
        </label>
      )}
      <input
        id={name}
        type="text"
        name={name}
        value={value}
        onChange={() => {}}
        className={styles['date-picker__field']}
        ref={inputRef}
        readOnly
        placeholder="Select date"
        {...props}
      />
    </div>
  );
};

export default DatePicker;