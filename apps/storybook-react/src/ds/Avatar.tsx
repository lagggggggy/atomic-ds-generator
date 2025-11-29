import React, { useState } from 'react';
import styles from './Avatar.module.css';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'busy' | '';
}

export const Avatar: React.FC<AvatarProps> = ({ 
  src,
  alt = '',
  initials = '',
  size = 'md',
  status = '',
  className,
  ...props 
}) => {
  const [imageError, setImageError] = useState(false);
  const showImage = src && !imageError;

  return (
    <div className={`${styles.avatar} ${styles[size]} ${className || ''}`} {...props}>
      {showImage ? (
        <img 
          src={src} 
          alt={alt} 
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
      {status && <div className={`${styles.status} ${styles[status]}`} />}
    </div>
  );
};