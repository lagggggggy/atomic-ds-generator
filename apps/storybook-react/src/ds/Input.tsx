import React from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  disabled,
  className, 
  ...props 
}) => {
  return (
    <div className={`${styles.container} ${disabled ? styles.disabled : ''}`}>
      {label && (
        <label className={`${styles.label} ${error ? styles.error : ''}`}>
          {label}
        </label>
      )}
      <input 
        className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
        disabled={disabled}
        {...props} 
      />
    </div>
  );
};