import React from 'react';
import { createComponent } from '@lit/react';
import { DSText as DSTextElement } from './ds-text';

export const DSText = createComponent({
  tagName: 'ds-text',
  elementClass: DSTextElement,
  react: React,
});