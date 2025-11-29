import React from 'react';
import styles from './Toggle.module.css';

interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  label, 
  disabled,
  checked,
  className, 
  ...props 
}) => {
  return (
    <label className={`${styles.container} ${disabled ? styles.disabled : ''} ${className || ''}`}>
      <div className={styles.toggleWrapper}>
        <input 
          type="checkbox"
          role="switch"
          className={styles.input}
          disabled={disabled}
          checked={checked}
          aria-checked={checked}
          {...props} 
        />
        <span className={styles.slider}></span>
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};