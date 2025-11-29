import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  title?: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  title, 
  disabled,
  children,
  className,
}) => {
  return (
    <div className={`${styles.card} ${disabled ? styles.disabled : ''} ${className || ''}`}>
      {title && <div className={styles.header}>{title}</div>}
      <div className={styles.body}>{children}</div>
    </div>
  );
};