import React from 'react';
import { createComponent } from '@lit/react';
import { DSLabel as DSLabelElement } from './ds-label';

export const DSLabel = createComponent({
  tagName: 'ds-label',
  elementClass: DSLabelElement,
  react: React,
});