import React from 'react';
import { createComponent } from '@lit/react';
import { DSSpinner as DSSpinnerElement } from './ds-spinner';

export const DSSpinner = createComponent({
  tagName: 'ds-spinner',
  elementClass: DSSpinnerElement,
  react: React,
});