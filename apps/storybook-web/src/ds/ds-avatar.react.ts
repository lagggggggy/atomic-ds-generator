import React from 'react';
import { createComponent } from '@lit/react';
import { DSAvatar as DSAvatarElement } from './ds-avatar';

export const DSAvatar = createComponent({
  tagName: 'ds-avatar',
  elementClass: DSAvatarElement,
  react: React,
});