import React from 'react';
import styles from './Link.module.css';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  underline?: boolean;
  external?: boolean;
}

export const Link: React.FC<LinkProps> = ({ 
  underline = false,
  external = false,
  children,
  className,
  target,
  rel,
  ...props 
}) => {
  return (
    <a 
      className={`${styles.link} ${underline ? styles.underline : ''} ${external ? styles.external : ''} ${className || ''}`}
      target={target || (external ? '_blank' : undefined)}
      rel={rel || (external ? 'noopener noreferrer' : undefined)}
      {...props}
    >
      {children}
    </a>
  );
};