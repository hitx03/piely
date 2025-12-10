import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'elevated'],
      description: 'Card variant',
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Card padding',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    padding: 'md',
    children: (
      <div>
        <h3 className="font-bold text-h2 mb-2">Card Title</h3>
        <p className="text-body text-text-secondary">
          This is a card with default styling and medium padding.
        </p>
      </div>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    padding: 'md',
    children: (
      <div>
        <h3 className="font-bold text-h2 mb-2">Elevated Card</h3>
        <p className="text-body text-text-secondary">
          This card has an elevated shadow for emphasis.
        </p>
      </div>
    ),
  },
};

export const NoPadding: Story = {
  args: {
    variant: 'default',
    padding: 'none',
    children: (
      <div className="p-4">
        <h3 className="font-bold text-h2 mb-2">Custom Padding</h3>
        <p className="text-body text-text-secondary">
          This card has no default padding, using custom padding instead.
        </p>
      </div>
    ),
  },
};

export const SmallPadding: Story = {
  args: {
    variant: 'default',
    padding: 'sm',
    children: (
      <div>
        <h3 className="font-bold text-h2 mb-2">Small Padding</h3>
        <p className="text-body text-text-secondary">Compact card with small padding.</p>
      </div>
    ),
  },
};

export const LargePadding: Story = {
  args: {
    variant: 'default',
    padding: 'lg',
    children: (
      <div>
        <h3 className="font-bold text-h2 mb-2">Large Padding</h3>
        <p className="text-body text-text-secondary">Spacious card with large padding.</p>
      </div>
    ),
  },
};

export const WithComplexContent: Story = {
  args: {
    variant: 'elevated',
    padding: 'md',
    children: <div>Content</div>,
  },
  render: (args) => (
    <Card {...args}>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-h2 mb-2">Expert Advice</h3>
          <p className="text-caption text-text-secondary mb-2">Product Validation</p>
        </div>
        <p className="text-body">
          Start by talking to at least 10 potential customers before writing any code.
          Understanding their pain points is crucial.
        </p>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-peach flex items-center justify-center font-bold">
            JD
          </div>
          <span className="text-caption text-text-secondary">Jane Doe • Expert</span>
        </div>
      </div>
    </Card>
  ),
};
