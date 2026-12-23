import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';

const meta: Meta<typeof Icon> = { title: 'Primitives/Icon', component: Icon };
export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = { args: { name: 'compass' } };
export const Large: Story = { args: { name: 'sliders', size: 32 } };
export const Colored: Story = { args: { name: 'gamepad', color: 'red', size: 28 } };
