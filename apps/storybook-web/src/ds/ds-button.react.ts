import React from 'react';
import { createComponent } from '@lit/react';
import { DSButton as DSButtonElement } from './ds-button';

export const DSButton = createComponent({
  tagName: 'ds-button',
  elementClass: DSButtonElement,
  react: React,
  events: {
    onClick: 'click',
  },
});