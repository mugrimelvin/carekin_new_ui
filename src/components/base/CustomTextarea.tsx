
import React, { forwardRef, useState } from 'react';

interface CustomTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCharCount?: boolean;
}

const CustomTextarea = forwardRef<HTMLTextAreaElement, CustomTextareaProps>(
  (
    {
      label,
      error,
      helperText,
      showCharCount,
      className = '',
      disabled,
      maxLength,
      value,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const charCount = value ? String(value).length : 0;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <textarea
            ref={ref}
            className={`
              w-full px-4 py-2.5 rounded-lg border transition-all duration-200
              ${
                error
                  ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : isFocused
                  ? 'border-teal-500 ring-2 ring-teal-100'
                  : 'border-gray-200 hover:border-gray-300'
              }
              ${disabled ? 'bg-gray-50 cursor-not-allowed opacity-60' : 'bg-white'}
              text-gray-900 placeholder:text-gray-400
              focus:outline-none resize-none
              ${className}
            `}
            disabled={disabled}
            maxLength={maxLength}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex-1">
            {error && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <i className="ri-error-warning-line text-base"></i>
                {error}
              </p>
            )}
            {helperText && !error && (
              <p className="text-sm text-gray-500">{helperText}</p>
            )}
          </div>
          {showCharCount && maxLength && (
            <p className={`text-sm ${charCount > maxLength * 0.9 ? 'text-orange-600' : 'text-gray-400'}`}>
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

CustomTextarea.displayName = 'CustomTextarea';

export default CustomTextarea;
