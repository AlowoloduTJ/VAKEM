import { useState } from 'react';

export const useForm = (initialValues = {}, validateFn) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name] && validateFn) {
      const validationErrors = validateFn({ ...values, [name]: value });
      setErrors(prev => ({ ...prev, [name]: validationErrors[name] || null }));
    }
  };

  const handleBlur = (name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    
    if (validateFn) {
      const validationErrors = validateFn(values);
      setErrors(prev => ({ ...prev, [name]: validationErrors[name] || null }));
    }
  };

  const handleSubmit = (onSubmit) => {
    return async (e) => {
      e.preventDefault();
      
      if (validateFn) {
        const validationErrors = validateFn(values);
        setErrors(validationErrors);
        
        if (Object.keys(validationErrors).length > 0) {
          return;
        }
      }
      
      await onSubmit(values);
    };
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setValues
  };
};
