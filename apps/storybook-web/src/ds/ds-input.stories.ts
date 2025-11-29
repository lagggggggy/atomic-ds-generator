import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './ds-input';

const meta: Meta = {
    title: 'Web Components/Components/Input',
    tags: ['autodocs'],
    render: (args) => html`
    <ds-input
      label="${args.label}"
      placeholder="${args.placeholder}"
      ?error="${args.error}"
      ?disabled="${args.disabled}"
    ></ds-input>
  `,
    argTypes: {
        label: { control: 'text' },
        placeholder: { control: 'text' },
        error: { control: 'boolean' },
        disabled: { control: 'boolean' },
    },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
    args: {
        label: 'Username',
        placeholder: 'Enter username',
    },
};

export const WithError: Story = {
    args: {
        label: 'Email',
        placeholder: 'Enter email',
        error: true,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Input',
        placeholder: 'Cannot type here',
        disabled: true,
    },
};
