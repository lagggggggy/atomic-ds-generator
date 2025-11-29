import React from 'react';
import styles from './CheckboxGroup.module.css';

interface CheckboxGroupProps {
  label?: string;
  error?: string;
  direction?: 'vertical' | 'horizontal';
  children: React.ReactNode;
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  error,
  direction = 'vertical',
  children,
  className
}) => {
  return (
    <fieldset className={`${styles.fieldset} ${className || ''}`}>
      {label && <legend className={styles.legend}>{label}</legend>}
      <div className={`${styles.group} ${styles[direction]}`}>
        {children}
      </div>
      {error && <div className={styles.error}>{error}</div>}
    </fieldset>
  );
};