import React, { type InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  wrapperClassName?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, error, id, className = '', wrapperClassName = '', ...props }) => {
  const inputId = id || props.name;
  return (
    <div className={`form-group ${wrapperClassName}`.trim()}>
      <label className="minimal-label" htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className={`minimal-input ${className}`.trim()}
        {...props}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default InputField;
