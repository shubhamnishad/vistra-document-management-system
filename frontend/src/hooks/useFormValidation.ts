import { useState } from "react";

type Validator<T> = (value: T) => string | undefined;

type Validators<T extends Record<string, unknown>> = {
  [K in keyof T]?: Validator<T[K]>;
};

export function useFormValidation<T extends Record<string, unknown>>(
  validators: Validators<T>,
) {
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const validateField = <K extends keyof T>(
    field: K,
    value: T[K],
  ): string | undefined => {
    const validator = validators[field];

    if (!validator) return undefined;

    const error = validator(value);

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));

    return error;
  };

  const validateForm = (values: T) => {
    const newErrors: Partial<Record<keyof T, string>> = {};

    (Object.keys(validators) as Array<keyof T>).forEach((field) => {
      const validator = validators[field];

      if (!validator) return;

      const error = validator(values[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    return newErrors;
  };

  const hasErrors = (errorsObj: Partial<Record<keyof T, string>>): boolean => {
    return Object.values(errorsObj).some(Boolean);
  };

  return {
    errors,
    validateField,
    validateForm,
    hasErrors,
    setErrors,
  };
}
