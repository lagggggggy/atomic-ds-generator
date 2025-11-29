import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
    title: 'Angular/Components/Button',
    component: ButtonComponent,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
    args: {
        variant: 'primary',
        size: 'md',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<app-button [variant]="variant" [size]="size" [disabled]="disabled">Primary Button</app-button>`,
    }),
};

export const Secondary: Story = {
    args: {
        variant: 'secondary',
        size: 'md',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<app-button [variant]="variant" [size]="size" [disabled]="disabled">Secondary Button</app-button>`,
    }),
};

export const Outline: Story = {
    args: {
        variant: 'outline',
        size: 'md',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<app-button [variant]="variant" [size]="size" [disabled]="disabled">Outline Button</app-button>`,
    }),
};

export const Small: Story = {
    args: {
        variant: 'primary',
        size: 'sm',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<app-button [variant]="variant" [size]="size" [disabled]="disabled">Small Button</app-button>`,
    }),
};

export const Disabled: Story = {
    args: {
        variant: 'primary',
        size: 'md',
        disabled: true,
    },
    render: (args) => ({
        props: args,
        template: `<app-button [variant]="variant" [size]="size" [disabled]="disabled">Disabled Button</app-button>`,
    }),
};
