import React from 'react';
import { createComponent } from '@lit/react';
import { DSDivider as DSDividerElement } from './ds-divider';

export const DSDivider = createComponent({
  tagName: 'ds-divider',
  elementClass: DSDividerElement,
  react: React,
});