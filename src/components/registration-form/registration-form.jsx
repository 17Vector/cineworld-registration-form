import { useEffect, useState } from 'react';
import FormRow from '../form-row/form-row';
import Input from '../ui/input/input';
import DatePicker from '../ui/date-picker/date-picker';
import Select from '../ui/select/select';
import Checkbox from '../ui/checkbox/checkbox';
import Button from '../ui/button/button';
import styles from './registration-form.module.scss';
import { useInput } from '../../hooks/use-form';

const RegistrationForm = () => {

  const firstName = useInput('', { minLength: 2 });
  const lastName = useInput('', { minLength: 2 });
  const dateOfBirth = useInput('', {});
  const email = useInput('', { isEmail: true, isRequired: true });
  const password = useInput('', { minLength: 6, isRequired: true });
  const repeatPassword = useInput('', { isRequired: true });
  const passwordsDoNotMatch = repeatPassword.value !== '' && repeatPassword.value !== password.value;
  const genre = useInput('', {});
  const subscribeCheckbox = useInput(false, {});
  const agreeCheckbox = useInput(false, { isCheckboxChecked: true });

  const allRequiredFieldsFilled =
    firstName.value !== '' &&
    lastName.value !== '' &&
    email.value !== '' &&
    password.value !== '' &&
    repeatPassword.value !== '' &&
    agreeCheckbox.value === true;

  const isFormValid =
    firstName.inputValid &&
    lastName.inputValid &&
    email.inputValid &&
    password.inputValid &&
    repeatPassword.inputValid &&
    !passwordsDoNotMatch &&
    agreeCheckbox.inputValid;

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formTouched, setFormTouched] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('cineworldRegistrationData');
    if (savedData) {
      setIsSubmitted(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormTouched(true);
    if (!isFormValid) return;

    const formData = {
      firstName: firstName.value,
      lastName: lastName.value,
      dateOfBirth: dateOfBirth.value,
      email: email.value,
      password: password.value,
      genre: genre.value,
      subscribe: subscribeCheckbox.value,
      agreed: agreeCheckbox.value,
    };

    localStorage.setItem('cineworldRegistrationData', JSON.stringify(formData));

    setIsSubmitted(true);
  };

  const handleReset = () => {
    localStorage.removeItem('cineworldRegistrationData');
    setIsSubmitted(false);
    setFormTouched(false);
  };

  if (isSubmitted) {
    return (
      <section className={styles['registration-form__success']}>
        <header className={styles['registration-form__header']}>
          <h1 className={styles['registration-form__title']}>Thank you for registering on the CineWorld portal</h1>
        </header>
        <Button onClick={handleReset}>
          REGISTER AGAIN
        </Button>
      </section>
    );
  }

  return (
    <section className={styles['registration-form']}>
      <header className={styles['registration-form__header']}>
        <h1 className={styles['registration-form__title']}>Register for CineWorld</h1>
      </header>
      
      <form className={styles['registration-form__form']} onSubmit={handleSubmit} noValidate>
        <FormRow>
          <Input
            label="First Name"
            type="text"
            name="firstName"
            placeholder="Tomas"
            required
            value={firstName.value}
            onChange={firstName.onChange}
            onBlur={firstName.onBlur}
            error={
              formTouched && firstName.minLengthError
                ? "Please enter a valid value"
                : null
            }
          />
          <Input
            label="Last Name" 
            type="text"
            name="lastName"
            placeholder="Edison"
            required
            value={lastName.value}
            onChange={lastName.onChange}
            onBlur={lastName.onBlur}
            error={
              formTouched && lastName.minLengthError
                ? "Please enter a valid value"
                : null
            }
          />
        </FormRow>
        <FormRow>
          <DatePicker
            label="Date of Birth"
            name="dateOfBirth"
            placeholder="DD.MM.YYYY"
          />
          <Input
            label="Email"
            type="email"
            name="email"
            placeholder="email@email.ru"
            required
            value={email.value}
            onChange={email.onChange}
            onBlur={email.onBlur}
            error={
              formTouched && email.emailError
                ? "Please enter a valid value"
                : null
            }
          />
        </FormRow>
        <FormRow>
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="******"
            required
            value={password.value}
            onChange={password.onChange}
            onBlur={password.onBlur}
            error={
              formTouched && password.minLengthError
                ? "Please enter a valid value"
                : null
            }
          />
          <Input
            label="Repeat Password"
            type="password" 
            name="repeatPassword"
            placeholder="******"
            required
            value={repeatPassword.value}
            onChange={repeatPassword.onChange}
            onBlur={repeatPassword.onBlur}
            error={
              formTouched && passwordsDoNotMatch
                ? "Please enter a valid value"
                : null
            }
          />
        </FormRow>
        <FormRow>
          <Select
            label="Select your favorite genre"
            name="favoriteGenre"
            value={genre.value}
            onChange={genre.onChange}
            onBlur={genre.onBlur}
            options={[
              { value: '', label: 'Favorite genre' },
              { value: 'comedy', label: 'Comedy' },
              { value: 'horror', label: 'Horror' },
              { value: 'adventure', label: 'Adventure' },
              { value: 'documentary', label: 'Documentary' },
              { value: 'cartoon', label: 'Cartoon' },
            ]}
          />
        </FormRow>
        
        <div className={styles['registration-form__checkboxes']}>
          <Checkbox
            name="subscribe"
            label="Subscribe to the latest updates of site materials"
            checked={subscribeCheckbox.value}
            onChange={(e) => subscribeCheckbox.onChange({ target: { value: e.target.checked } })}
          />
          <Checkbox
            name="agreement"
            checked={agreeCheckbox.value}
            onChange={(e) => agreeCheckbox.onChange({ target: { value: e.target.checked } })}
            label={
              <>
                I accept the terms of the "
                <a
                  href=""
                  className={styles['registration-form__checkbox-link']}
                >
                  Personal Data Processing Policy
                </a>
                " and, for the purpose of establishing feedback with me, I consent to the
                processing of my personal data.
              </>
            }
            error={
              formTouched && agreeCheckbox.checkboxError
                ? "Please enter a valid value"
                : null
            }
          />
          </div>
        <div className={styles['registration-form__button-wrapper']}>
          <Button disabled={
              formTouched
                ? !isFormValid           
                : !allRequiredFieldsFilled
            } 
            type="submit">
            REGISTER
          </Button>
        </div>
      </form>
    </section>
  );
};

export default RegistrationForm;