import React from 'react';
import { createComponent } from '@lit/react';
import { DSRadio as DSRadioElement } from './ds-radio';

export const DSRadio = createComponent({
  tagName: 'ds-radio',
  elementClass: DSRadioElement,
  react: React,
  events: {
    onChange: 'ds-change',
  },
});