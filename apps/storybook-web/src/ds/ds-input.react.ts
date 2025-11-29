import React from 'react';
import { createComponent } from '@lit/react';
import { DSInput as DSInputElement } from './ds-input';

export const DSInput = createComponent({
  tagName: 'ds-input',
  elementClass: DSInputElement,
  react: React,
  events: {
    onInput: 'ds-input',
  },
});