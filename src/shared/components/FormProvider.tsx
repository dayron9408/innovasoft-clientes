import React, {
  createContext,
  useContext,
  ReactNode,
  useCallback,
  useState
} from 'react'

/**
 * Form composition pattern context
 * Allows child components (FormField, FormSubmit) to access form state and methods
 * without prop drilling
 */

interface FormContextType {
  values: Record<string, any>
  errors: Record<string, string>
  touched: Record<string, boolean>
  isSubmitting: boolean

  setFieldValue: (field: string, value: any) => void
  setFieldError: (field: string, error: string) => void
  setFieldTouched: (field: string, touched: boolean) => void
  setIsSubmitting: (isSubmitting: boolean) => void
  handleBlur: (fieldName: string) => () => void
  clearErrors: () => void
}

const FormContext = createContext<FormContextType | undefined>(undefined)

/**
 * Hook to access form context - must be used inside FormProvider
 */
export function useForm(): FormContextType {
  const context = useContext(FormContext)
  if (!context) {
    throw new Error('useForm must be used inside FormProvider')
  }
  return context
}

interface FormProviderProps {
  children: ReactNode
  initialValues: Record<string, any>
  onSubmit: (values: Record<string, any>) => Promise<void> | void
}

/**
 * Form Provider - Compound Component Pattern
 * Manages form state and provides it to all child components
 */
export const FormProvider: React.FC<FormProviderProps> = ({
  children,
  initialValues
}) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const setFieldValue = useCallback(
    (field: string, value: any) => {
      setValues(prev => ({ ...prev, [field]: value }))
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }))
      }
    },
    [errors]
  )

  const setFieldError = useCallback((field: string, error: string) => {
    setErrors(prev => ({ ...prev, [field]: error }))
  }, [])

  const setFieldTouched = useCallback((field: string, touched: boolean) => {
    setTouched(prev => ({ ...prev, [field]: touched }))
  }, [])

  const handleBlur = useCallback(
    (fieldName: string) => {
      return () => setFieldTouched(fieldName, true)
    },
    [setFieldTouched]
  )

  const clearErrors = useCallback(() => {
    setErrors({})
  }, [])

  const contextValue: FormContextType = {
    values,
    errors,
    touched,
    isSubmitting,
    setFieldValue,
    setFieldError,
    setFieldTouched,
    setIsSubmitting,
    handleBlur,
    clearErrors
  }

  return (
    <FormContext.Provider value={contextValue}>{children}</FormContext.Provider>
  )
}

export default FormProvider
