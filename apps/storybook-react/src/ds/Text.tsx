import React from 'react';
import styles from './Text.module.css';

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  variant?: 'primary' | 'secondary' | 'muted' | 'error' | 'success';
  as?: 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({ 
  size = 'md',
  weight = 'normal',
  variant = 'primary',
  as: Component = 'p',
  children,
  className,
  ...props 
}) => {
  const classes = [
    styles.text,
    styles[size],
    styles[weight],
    variant !== 'primary' ? styles[variant] : '',
    className
  ].filter(Boolean).join(' ');

  return React.createElement(Component, { className: classes, ...props }, children);
};