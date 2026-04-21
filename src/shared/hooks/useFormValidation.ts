/**
 * Reusable form hooks for managing form state and validation
 */

import { useCallback } from 'react'

// Tipo para el valor de un campo (puede ser string, número, etc.)
export type FormFieldValue = string | number | readonly string[] | undefined

// Tipos para las reglas de validación
export interface ValidationRule {
  required?: boolean | string
  minLength?: { value: number; message: string }
  pattern?: { value: RegExp; message: string }
  custom?: (value: FormFieldValue) => string | undefined
}

export interface FormValidationRules {
  [fieldName: string]: ValidationRule
}

// Tipo para la función de validación
export type ValidateFunction = (
  fieldName: string,
  value: FormFieldValue
) => string

/**
 * Hook for form validation
 * @param rules - Validation rules for form fields
 * @returns validate function that validates a field
 */
export function useFormValidation(rules: FormValidationRules): {
  validate: ValidateFunction
} {
  const validate = useCallback<ValidateFunction>(
    (fieldName: string, value: FormFieldValue): string => {
      const fieldRules = rules[fieldName]
      if (!fieldRules) return ''

      // Check required
      if (fieldRules.required) {
        if (!value || (typeof value === 'string' && !value.trim())) {
          return typeof fieldRules.required === 'string'
            ? fieldRules.required
            : `${fieldName} es obligatorio`
        }
      }

      // Check minLength (solo para strings o arrays)
      if (fieldRules.minLength && value && typeof value === 'string') {
        if (value.length < fieldRules.minLength.value) {
          return fieldRules.minLength.message
        }
      }

      // Check pattern (solo para strings)
      if (fieldRules.pattern && value && typeof value === 'string') {
        if (!fieldRules.pattern.value.test(value)) {
          return fieldRules.pattern.message
        }
      }

      // Custom validation
      if (fieldRules.custom) {
        const customError = fieldRules.custom(value)
        if (customError) return customError
      }

      return ''
    },
    [rules]
  )

  return { validate }
}
