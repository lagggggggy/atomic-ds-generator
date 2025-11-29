import { ComponentType } from '@atomic/core';

export const SUPPORTED_COMPONENTS: Array<{ id: ComponentType; name: string }> = [
    { id: 'button', name: 'Button' },
    { id: 'input', name: 'Input' },
    { id: 'checkbox', name: 'Checkbox' },
    { id: 'radio', name: 'Radio' },
    { id: 'toggle', name: 'Toggle' },
    { id: 'label', name: 'Label' },
    { id: 'badge', name: 'Badge' },
    { id: 'spinner', name: 'Spinner' },
    { id: 'icon', name: 'Icon' },
    { id: 'avatar', name: 'Avatar' },
    { id: 'divider', name: 'Divider' },
    { id: 'link', name: 'Link' },
    { id: 'text', name: 'Text' },
    { id: 'checkbox-group', name: 'Checkbox Group' },
    { id: 'card', name: 'Card' },
];
