import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from './Button';

const meta: Meta<typeof Card> = {
    title: 'React/Components/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
        title: { control: 'text' },
        disabled: { control: 'boolean' },
    },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
    args: {
        title: 'Card Title',
        children: 'This is the card content.',
    },
};

export const WithAction: Story = {
    args: {
        title: 'Interactive Card',
        children: (
            <>
                <p style={{ marginBottom: '1rem' }}>
                    This card uses the generated styles and structure.
                </p>
                <Button variant="outline" size="sm">
                    Action
                </Button>
            </>
        ),
    },
};

export const Disabled: Story = {
    args: {
        title: 'Disabled Card',
        disabled: true,
        children: 'This content is disabled.',
    },
};
