import React from 'react';
import { createComponent } from '@lit/react';
import { DSIcon as DSIconElement } from './ds-icon';

export const DSIcon = createComponent({
  tagName: 'ds-icon',
  elementClass: DSIconElement,
  react: React,
});