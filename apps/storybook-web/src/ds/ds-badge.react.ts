import React from 'react';
import { createComponent } from '@lit/react';
import { DSBadge as DSBadgeElement } from './ds-badge';

export const DSBadge = createComponent({
  tagName: 'ds-badge',
  elementClass: DSBadgeElement,
  react: React,
});