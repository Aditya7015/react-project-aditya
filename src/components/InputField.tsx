
import React from 'react'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: InputVariant;
  size?: InputSize;
  type?: string;
  name?: string;
  id?: string;
  clearable?: boolean;
  passwordToggle?: boolean;
  'aria-label'?: string;
}

const sizeStyles: Record<InputSize, string> = {
  sm: 'text-sm py-2 px-3',
  md: 'text-base py-2.5 px-3.5',
  lg: 'text-lg py-3 px-4'
}

const variantStyles: Record<InputVariant, string> = {
  filled: 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-200',
  outlined: 'bg-transparent border-gray-300 dark:border-gray-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-200',
  ghost: 'bg-transparent border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-200'
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  name,
  id,
  clearable = false,
  passwordToggle = false,
  'aria-label': ariaLabel
}) => {
  const [isPassword, setIsPassword] = React.useState(type === 'password')
  const inputId = id || name || `input-${Math.random().toString(36).slice(2,8)}`

  const effectiveType = isPassword ? 'password' : type

  const showClear = clearable && !disabled && !loading && value && value.length > 0

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className={`relative`}>
        <input
          id={inputId}
          name={name}
          aria-invalid={invalid || !!errorMessage}
          aria-describedby={(helperText || errorMessage) ? `${inputId}-desc` : undefined}
          aria-busy={loading || undefined}
          aria-label={ariaLabel}
          disabled={disabled}
          type={effectiveType}
          className={[
            'input-base w-full',
            sizeStyles[size],
            variantStyles[variant],
            invalid || errorMessage ? 'border-red-500 focus:ring-red-200' : '',
            disabled ? 'opacity-60' : '',
            loading ? 'pr-10' : ''
          ].join(' ')}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        {loading && (
          <span className="absolute inset-y-0 right-3 inline-flex items-center" aria-hidden>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.2"/>
              <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4"/>
            </svg>
          </span>
        )}
        {passwordToggle && type === 'password' && (
          <button
            type="button"
            className="absolute inset-y-0 right-3 my-auto text-sm text-gray-600 dark:text-gray-300 hover:underline"
            aria-label={isPassword ? 'Show password' : 'Hide password'}
            onClick={() => setIsPassword(p => !p)}
          >
            {isPassword ? 'Show' : 'Hide'}
          </button>
        )}
        {showClear && (
          <button
            type="button"
            className="absolute inset-y-0 right-3 my-auto text-sm text-gray-600 dark:text-gray-300 hover:underline"
            aria-label="Clear input"
            onClick={(e) => {
              onChange?.({ target: { value: '' } } as any)
            }}
          >
            Clear
          </button>
        )}
      </div>
      {(helperText || errorMessage) && (
        <p id={`${inputId}-desc`} className={`mt-1 text-sm ${errorMessage ? 'text-red-600' : 'text-gray-500 dark:text-gray-400'}`}>
          {errorMessage || helperText}
        </p>
      )}
    </div>
  )
}

export default InputField
