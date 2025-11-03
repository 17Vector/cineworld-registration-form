import React from 'react';
import logo from '../../assets/images/logo.svg';
import styles from './header.module.scss';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <div className={styles.header__brand}>
          <img 
            src={logo} 
            alt="CineWorld" 
            className={styles.header__logo}
          />
          <span className={styles.header__title}>CineWorld</span>
        </div>
        <div className='styles.header__toggle-theme'>
          <span className={styles.header__themeLabel}>Dark theme</span>
        </div>
      </div>
      <div className={styles.header__divider}></div>
    </header>
  );
};

export default Header;