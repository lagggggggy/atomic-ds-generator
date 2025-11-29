import React from 'react';
import { createComponent } from '@lit/react';
import { DSToggle as DSToggleElement } from './ds-toggle';

export const DSToggle = createComponent({
  tagName: 'ds-toggle',
  elementClass: DSToggleElement,
  react: React,
  events: {
    onChange: 'ds-change',
  },
});