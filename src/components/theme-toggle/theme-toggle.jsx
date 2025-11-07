import React from 'react';
import styles from './theme-toggle.module.scss';
import lightRect from '../../assets/images/toggle-rectangle-light-theme.svg';
import darkRect from '../../assets/images/toggle-rectangle-dark-theme.svg';
import Ellipse from '../../assets/images/toggle-ellipse.svg';

const ThemeToggle = ({ onChange }) => {
  
  const [isDark, setIsDark] = React.useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  );

  const toggle = () => {
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setIsDark(!isDark);
    onChange?.();
  };

  return (
    <div className={styles['theme-toggle']} onClick={toggle}>
      <img
        src={isDark ? lightRect : darkRect}
        alt="Toggle background"
        className={styles['theme-toggle__rect']}
      />
      <img
        src={Ellipse}
        alt="Toggle circle"
        className={`${styles['theme-toggle__ellipse']} ${
          isDark ? styles['theme-toggle__ellipse--dark'] : ''
        }`}
      />
    </div>
  );
};

export default ThemeToggle;