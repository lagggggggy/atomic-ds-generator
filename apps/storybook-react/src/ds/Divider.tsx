import React from 'react';
import styles from './Divider.module.css';

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({ 
  orientation = 'horizontal',
  label,
  children,
  className,
  ...props 
}) => {
  if (label || children) {
    return (
      <div className={`${styles.divider} ${styles.withLabel} ${className || ''}`}>
        <span className={styles.label}>{children || label}</span>
      </div>
    );
  }

  return (
    <hr 
      className={`${styles.divider} ${orientation === 'vertical' ? styles.vertical : ''} ${className || ''}`}
      {...props}
    />
  );
};