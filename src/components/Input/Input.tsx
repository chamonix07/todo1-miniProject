import React, { memo, useCallback } from 'react';
import './Input.css';

interface InputProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  type?: string;
  disabled?: boolean;
  className?: string;
}

const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChange,
  onKeyPress,
  type = 'text',
  disabled = false,
  className = ''
}) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  return (
    <input
      type={type}
      className={`custom-input ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      onKeyPress={onKeyPress}
      disabled={disabled}
    />
  );
};

export default memo(Input);
