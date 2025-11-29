import React, { useEffect, useRef } from 'react';
import styles from './Checkbox.module.css';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ 
  label, 
  indeterminate,
  disabled,
  className,
  ...props 
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className={`${styles.container} ${disabled ? styles.disabled : ''} ${className || ''}`}>
      <input 
        ref={ref}
        type="checkbox" 
        className={styles.input}
        disabled={disabled}
        {...props} 
      />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};