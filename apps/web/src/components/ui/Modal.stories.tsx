import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from './Button';
import { useState } from 'react';

const meta = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Modal open state',
    },
    title: {
      control: 'text',
      description: 'Modal title',
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'Modal Title',
    children: <p>This is a simple modal with some content.</p>,
    onClose: () => console.log('Modal closed'),
  },
};

export const WithFooter: Story = {
  args: {
    isOpen: true,
    title: 'Confirm Action',
    children: <p>Are you sure you want to proceed with this action?</p>,
    footer: (
      <>
        <Button variant="secondary" onClick={() => console.log('Cancel')}>
          Cancel
        </Button>
        <Button variant="primary" onClick={() => console.log('Confirm')}>
          Confirm
        </Button>
      </>
    ),
    onClose: () => console.log('Modal closed'),
  },
};

export const WithoutTitle: Story = {
  args: {
    isOpen: true,
    children: (
      <div className="text-center">
        <p className="text-h1 font-bold mb-4">Welcome!</p>
        <p className="text-body text-text-secondary">
          Get started by describing your startup idea.
        </p>
      </div>
    ),
    footer: (
      <Button variant="primary" onClick={() => console.log('Get Started')}>
        Get Started
      </Button>
    ),
    onClose: () => console.log('Modal closed'),
  },
};

export const LongContent: Story = {
  args: {
    isOpen: true,
    title: 'Terms and Conditions',
    children: (
      <div className="space-y-4">
        <p className="text-body">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p className="text-body">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p className="text-body">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>
        <p className="text-body">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur.
        </p>
      </div>
    ),
    footer: (
      <>
        <Button variant="secondary" onClick={() => console.log('Decline')}>
          Decline
        </Button>
        <Button variant="primary" onClick={() => console.log('Accept')}>
          Accept
        </Button>
      </>
    ),
    onClose: () => console.log('Modal closed'),
  },
};

export const Interactive: Story = {
  args: {
    isOpen: false,
    onClose: () => {},
    children: <p>Content</p>,
  },
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button variant="primary" onClick={() => setIsOpen(true)}>
          Open Modal
        </Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Interactive Modal"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </>
          }
        >
          <p className="text-body">
            Click outside the modal, press ESC, or use the buttons to close it.
          </p>
        </Modal>
      </>
    );
  },
};
