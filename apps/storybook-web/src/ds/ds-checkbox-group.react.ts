import React from 'react';
import { createComponent } from '@lit/react';
import { DSCheckboxGroup as DSCheckboxGroupElement } from './ds-checkbox-group';

export const DSCheckboxGroup = createComponent({
  tagName: 'ds-checkbox-group',
  elementClass: DSCheckboxGroupElement,
  react: React,
});