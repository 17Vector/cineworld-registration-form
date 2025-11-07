import { useEffect, useState } from 'react';

export const useValidation = (value, validations) => {
  const [minLengthError, setMinLengthError] = useState(false)
  const [emailError, setEmailError] = useState(false);
  const [passwordMismatchError, setPasswordMismatchError] = useState(false);
  const [isEmptyError, setIsEmptyError] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);

  const [inputValid, setInputValid] = useState(true)

  useEffect(() => {
    for (const validation in validations) {
      switch (validation) {
        case 'minLength':
          setMinLengthError(value.length < validations[validation]);
          break;
        case 'isEmail':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          setEmailError(!emailRegex.test(value) && value !== '');
          break;
        case 'isRequired':
          setIsEmptyError(value === '' || value === null || value === undefined);
          break;
        case 'isCheckboxChecked':
          setCheckboxError(!value);
          break;
      }
    }
  }, [value])

  useEffect(() => {
    if (
      minLengthError ||
      emailError ||
      passwordMismatchError ||
      isEmptyError ||
      checkboxError
    ) {
      setInputValid(false);
    } else {
      setInputValid(true);
    }
  }, [
    minLengthError,
    emailError,
    passwordMismatchError,
    isEmptyError,
    checkboxError,
  ]);

  return {
    minLengthError,
    emailError,
    passwordMismatchError,
    isEmptyError,
    checkboxError,
    inputValid,
  };
}