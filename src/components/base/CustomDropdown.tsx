import React, { useEffect, useRef } from 'react';

interface DropdownOption {
  label: string;
  value: string;
  icon?: string;
  color?: string;
}

interface CustomDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  options: DropdownOption[];
  onSelect: (value: string) => void;
  position?: { top: number; left: number; right?: number };
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  isOpen,
  onClose,
  options,
  onSelect,
  position
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="fixed bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 min-w-48 animate-slideDown"
      style={{
        top: position?.top,
        left: position?.left,
        right: position?.right
      }}
    >
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => {
            onSelect(option.value);
            onClose();
          }}
          className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3 cursor-pointer transition-colors"
          style={{ color: option.color || '#374151' }}
        >
          {option.icon && <i className={`${option.icon} text-lg`}></i>}
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default CustomDropdown;
