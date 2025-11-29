import React from 'react';
import styles from './Icon.module.css';

interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  svg?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  size = 'md',
  name = '',
  svg,
  children,
  className,
  ...props 
}) => {
  return (
    <div 
      className={`${styles.icon} ${styles[size]} ${className || ''}`}
      role="img"
      aria-label={name}
      {...props}
    >
      {svg ? <div dangerouslySetInnerHTML={{ __html: svg }} /> : children}
    </div>
  );
};