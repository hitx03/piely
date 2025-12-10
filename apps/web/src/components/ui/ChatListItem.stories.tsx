import type { Meta, StoryObj } from '@storybook/react';
import { ChatListItem } from './ChatListItem';
import { fn } from '@storybook/test';

const meta = {
  title: 'UI/ChatListItem',
  component: ChatListItem,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Chat title',
    },
    preview: {
      control: 'text',
      description: 'Preview text',
    },
    timestamp: {
      control: 'text',
      description: 'Timestamp',
    },
    selected: {
      control: 'boolean',
      description: 'Selected state',
    },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof ChatListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'My Startup Journey',
    preview: 'Let me tell you about my SaaS idea...',
    timestamp: '2m ago',
  },
};

export const Selected: Story = {
  args: {
    title: 'My Startup Journey',
    preview: 'Let me tell you about my SaaS idea...',
    timestamp: '2m ago',
    selected: true,
  },
};

export const WithoutPreview: Story = {
  args: {
    title: 'Quick Chat',
    timestamp: '1h ago',
  },
};

export const LongContent: Story = {
  args: {
    title: 'This is a very long chat title that should truncate when it gets too long',
    preview: 'This is a very long preview text that should also truncate when it exceeds the available width',
    timestamp: '3d ago',
  },
};

export const Multiple: Story = {
  args: {
    title: 'Example',
  },
  render: () => (
    <div className="w-80 space-y-2">
      <ChatListItem
        title="My Startup Journey"
        preview="Let me tell you about my SaaS idea..."
        timestamp="2m ago"
        selected
      />
      <ChatListItem
        title="Product Validation"
        preview="How do I validate my product idea?"
        timestamp="1h ago"
      />
      <ChatListItem
        title="Funding Strategy"
        preview="What are my funding options?"
        timestamp="2d ago"
      />
      <ChatListItem
        title="Team Building"
        timestamp="1w ago"
      />
    </div>
  ),
};
