import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './ds-button';

const meta: Meta = {
    title: 'Web Components/Components/Button',
    tags: ['autodocs'],
    render: (args) => html`
    <ds-button
      variant="${args.variant}"
      size="${args.size}"
      ?disabled="${args.disabled}"
    >
      ${args.label}
    </ds-button>
  `,
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'outline', 'ghost', 'link'],
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
        },
        disabled: {
            control: 'boolean',
        },
        label: {
            control: 'text',
        },
    },
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
    args: {
        variant: 'primary',
        label: 'Primary Button',
    },
};

export const Secondary: Story = {
    args: {
        variant: 'secondary',
        label: 'Secondary Button',
    },
};

export const Outline: Story = {
    args: {
        variant: 'outline',
        label: 'Outline Button',
    },
};

export const Small: Story = {
    args: {
        size: 'sm',
        label: 'Small Button',
    },
};

export const Disabled: Story = {
    args: {
        variant: 'primary',
        disabled: true,
        label: 'Disabled Button',
    },
};
