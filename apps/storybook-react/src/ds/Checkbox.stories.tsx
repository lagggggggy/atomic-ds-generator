import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
    title: 'React/Components/Checkbox',
    component: Checkbox,
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text' },
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        indeterminate: { control: 'boolean' },
    },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
    args: {
        label: 'Accept Terms',
    },
};

export const Checked: Story = {
    args: {
        label: 'Checked Checkbox',
        checked: true,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Checkbox',
        disabled: true,
    },
};

export const DisabledChecked: Story = {
    args: {
        label: 'Disabled Checked',
        checked: true,
        disabled: true,
    },
};
