
import React, { forwardRef } from 'react';

interface CustomRadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  error?: string;
}

const CustomRadio = forwardRef<HTMLInputElement, CustomRadioProps>(
  ({ label, description, error, className = '', disabled, checked, ...props }, ref) => {
    return (
      <div className="w-full">
        <label className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              ref={ref}
              type="radio"
              className="sr-only peer"
              disabled={disabled}
              checked={checked}
              {...props}
            />
            <div
              className={`
                w-5 h-5 rounded-full border-2 transition-all duration-200
                flex items-center justify-center
                ${
                  error
                    ? 'border-red-300'
                    : 'border-gray-300 peer-focus:border-teal-500 peer-focus:ring-2 peer-focus:ring-teal-100'
                }
                ${checked ? 'border-teal-500' : 'bg-white'}
                ${!disabled && 'hover:border-teal-400'}
              `}
            >
              {checked && (
                <div className="w-2.5 h-2.5 rounded-full bg-teal-500"></div>
              )}
            </div>
          </div>
          {(label || description) && (
            <div className="flex-1">
              {label && (
                <span className="block text-sm font-medium text-gray-700">
                  {label}
                </span>
              )}
              {description && (
                <span className="block text-sm text-gray-500 mt-0.5">
                  {description}
                </span>
              )}
            </div>
          )}
        </label>
        {error && (
          <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1 ml-8">
            <i className="ri-error-warning-line text-base"></i>
            {error}
          </p>
        )}
      </div>
    );
  }
);

CustomRadio.displayName = 'CustomRadio';

export default CustomRadio;
