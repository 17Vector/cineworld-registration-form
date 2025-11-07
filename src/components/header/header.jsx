import React from 'react';
import styles from './header.module.scss';
import useTheme from '../../hooks/use-theme';
import ThemeToggle from '../theme-toggle/theme-toggle';

const Header = () => {
  const toggleTheme = useTheme()
  
  const [isDark, setIsDark] = React.useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  );
  const themeLabel = isDark ? 'Light theme' : 'Dark theme';
    

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <div className={styles.header__brand}>
          <span className={styles.header__logo}></span>
          <span className={styles.header__title}>CineWorld</span>
        </div>
        <div className={styles['header__toggle-theme']}>
           <ThemeToggle onChange={() => {
              toggleTheme();
              setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
            }} />
          <span className={styles['header__toggle-label']}>{themeLabel}</span>
        </div>
      </div>
      <div className={styles.header__divider}></div>
    </header>
  );
};

export default Header;