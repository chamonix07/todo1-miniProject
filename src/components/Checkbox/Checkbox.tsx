import React, { memo } from 'react';
import { CheckOutlined } from '@ant-design/icons';
import './Checkbox.css';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, disabled = false }) => {
  return (
    <label className="checkbox-container">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="checkbox-input"
      />
      <span className={`checkbox-custom ${checked ? 'checked' : ''}`}>
        {checked && <CheckOutlined className="checkbox-icon" />}
      </span>
    </label>
  );
};

export default memo(Checkbox);
