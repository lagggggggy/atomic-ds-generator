import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './ds-card';

const meta: Meta = {
  title: 'Web Components/Components/Card',
  tags: ['autodocs'],
  render: (args) => html`
    <ds-card
      title="${args.title}"
      ?disabled="${args.disabled}"
    >
      ${args.content}
    </ds-card>
  `,
  argTypes: {
    title: { control: 'text' },
    disabled: { control: 'boolean' },
    content: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    title: 'Card Title',
    content: 'This is the card content.',
  },
};

export const Disabled: Story = {
  args: {
    title: 'Disabled Card',
    disabled: true,
    content: 'This content is disabled.',
  },
};
