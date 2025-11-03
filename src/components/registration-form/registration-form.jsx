import React from 'react';
import FormRow from '../form-row/form-row';
import Input from '../ui/input/input';
import DatePicker from '../ui/date-picker/date-picker';
import Select from '../ui/select/select';
import Checkbox from '../ui/checkbox/checkbox';
import Button from '../ui/button/button';
import styles from './registration-form.module.scss';

const RegistrationForm = ({ onSuccess }) => {
  return (
    <section className={styles['registration-form']}>
      <header className={styles['registration-form__header']}>
        <h1 className={styles['registration-form__title']}>Register for CineWorld</h1>
      </header>
      
      <form className={styles['registration-form__form']} noValidate>
        <FormRow>
          <Input
            label="First Name"
            type="text"
            name="firstName"
            required
          />
          <Input
            label="Last Name" 
            type="text"
            name="lastName"
            required
          />
        </FormRow>
        <FormRow>
          <DatePicker
            label="Date of Birth"
            name="dateOfBirth"
          />
          <Input
            label="Email"
            type="email"
            name="email"
            required
          />
        </FormRow>
        <FormRow>
          <Input
            label="Password"
            type="password"
            name="password"
            required
          />
          <Input
            label="Repeat Password"
            type="password" 
            name="repeatPassword"
            required
          />
        </FormRow>
        <FormRow>
          <Select
            label="Select your favourite genre"
            name="favoriteGenre"
            options={[
              { value: '', label: 'Select genre' },
              { value: 'comedy', label: 'Comedy' },
              { value: 'horror', label: 'Horror' },
              { value: 'adventure', label: 'Adventure' },
              { value: 'documentary', label: 'Documentary' },
              { value: 'cartoon', label: 'Cartoon' },
            ]}
          />
        </FormRow>
        <FormRow>
          <div className={styles['registration-form__checkboxes']}>
            <Checkbox
              name="subscribe"
              label="Subscribe to the latest updates of site materials"
            />
            <Checkbox
              name="agreement"
              label={
                <>
                  I accept the terms of the "
                  <a
                    href=""
                    className={styles.checkbox__link}
                  >
                    Personal Data Processing Policy
                  </a>
                  " and, for the purpose of establishing feedback with me, I consent to the
                  processing of my personal data.
                </>
              }
              required
            />
          </div>
        </FormRow>
        <div className={styles['registration-form__button-wrapper']}>
          <Button type="submit" disabled={true}>
            REGISTER
          </Button>
        </div>
      </form>
    </section>
  );
};

export default RegistrationForm;