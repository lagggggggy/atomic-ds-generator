import React from 'react';
import { createComponent } from '@lit/react';
import { DSLink as DSLinkElement } from './ds-link';

export const DSLink = createComponent({
  tagName: 'ds-link',
  elementClass: DSLinkElement,
  react: React,
});