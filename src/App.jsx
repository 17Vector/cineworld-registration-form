import React from 'react';
import Header from './components/header/header';
import RegistrationForm from './components/registration-form/registration-form';
import './styles/globals.scss';
import './styles/fonts.scss';
import './styles/air-date-picker-custom.scss';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <RegistrationForm/>
      </main>
    </div>
  );
}

export default App;