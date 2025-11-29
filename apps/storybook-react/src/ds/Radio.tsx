import React from 'react';
import styles from './Radio.module.css';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({ 
  label, 
  disabled,
  className, 
  ...props 
}) => {
  return (
    <label className={`${styles.container} ${disabled ? styles.disabled : ''} ${className || ''}`}>
      <input 
        type="radio"
        className={styles.input}
        disabled={disabled}
        {...props} 
      />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};