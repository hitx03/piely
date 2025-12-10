import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Avatar size',
    },
    src: {
      control: 'text',
      description: 'Image source URL',
    },
    alt: {
      control: 'text',
      description: 'Alt text',
    },
    fallback: {
      control: 'text',
      description: 'Fallback text',
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User Avatar',
    size: 'md',
  },
};

export const WithFallback: Story = {
  args: {
    alt: 'John Doe',
    fallback: 'JD',
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    alt: 'Small Avatar',
    fallback: 'SA',
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    alt: 'Medium Avatar',
    fallback: 'MA',
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    alt: 'Large Avatar',
    fallback: 'LA',
    size: 'lg',
  },
};

export const AllSizes: Story = {
  args: {
    alt: 'Avatar',
  },
  render: () => (
    <div className="flex gap-4 items-end">
      <Avatar size="sm" alt="Small" fallback="S" />
      <Avatar size="md" alt="Medium" fallback="M" />
      <Avatar size="lg" alt="Large" fallback="L" />
    </div>
  ),
};
