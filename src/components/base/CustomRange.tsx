
import React, { forwardRef, useState } from 'react';

interface CustomRangeProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
  showValue?: boolean;
  valueFormatter?: (value: number) => string;
  leftLabel?: string;
  rightLabel?: string;
}

const CustomRange = forwardRef<HTMLInputElement, CustomRangeProps>(
  (
    {
      label,
      error,
      helperText,
      showValue = true,
      valueFormatter,
      leftLabel,
      rightLabel,
      className = '',
      disabled,
      min = 0,
      max = 100,
      value,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const numValue = Number(value) || Number(min);
    const percentage = ((numValue - Number(min)) / (Number(max) - Number(min))) * 100;

    const displayValue = valueFormatter ? valueFormatter(numValue) : numValue;

    return (
      <div className="w-full">
        {label && (
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              {label}
              {props.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {showValue && (
              <span className="text-sm font-semibold text-teal-600">
                {displayValue}
              </span>
            )}
          </div>
        )}
        <div className="relative">
          <input
            ref={ref}
            type="range"
            min={min}
            max={max}
            value={value}
            className="sr-only peer"
            disabled={disabled}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          <div
            className={`
              relative h-2 rounded-full transition-all duration-200
              ${disabled ? 'bg-gray-200 cursor-not-allowed opacity-60' : 'bg-gray-200 cursor-pointer'}
              ${isFocused ? 'ring-2 ring-teal-100' : ''}
            `}
            onClick={(e) => {
              if (disabled || !props.onChange) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = (e.clientX - rect.left) / rect.width;
              const newValue = Number(min) + percent * (Number(max) - Number(min));
              const roundedValue = Math.round(newValue);
              props.onChange({
                target: { value: String(roundedValue) },
              } as React.ChangeEvent<HTMLInputElement>);
            }}
          >
            {/* Progress bar */}
            <div
              className="absolute left-0 top-0 h-full bg-teal-500 rounded-full transition-all duration-200"
              style={{ width: `${percentage}%` }}
            ></div>
            {/* Thumb */}
            <div
              className={`
                absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full
                bg-white border-2 border-teal-500 shadow-md
                transition-all duration-200
                ${!disabled && 'hover:scale-110'}
                ${isFocused ? 'scale-110 ring-2 ring-teal-100' : ''}
              `}
              style={{ left: `calc(${percentage}% - 10px)` }}
            ></div>
          </div>
        </div>
        {(leftLabel || rightLabel) && (
          <div className="flex items-center justify-between mt-1.5">
            {leftLabel && <span className="text-xs text-gray-500">{leftLabel}</span>}
            {rightLabel && <span className="text-xs text-gray-500">{rightLabel}</span>}
          </div>
        )}
        {error && (
          <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
            <i className="ri-error-warning-line text-base"></i>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

CustomRange.displayName = 'CustomRange';

export default CustomRange;
