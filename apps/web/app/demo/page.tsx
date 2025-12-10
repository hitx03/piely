'use client';

import { Button, Avatar, SearchBar, ChatListItem, Card, Modal } from '../../src/components/ui';
import { useState } from 'react';

export default function DemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-secondary p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-h1 font-bold">UI Component Library Demo</h1>

        <Card variant="elevated" padding="lg">
          <h2 className="text-h2 font-bold mb-4">Buttons</h2>
          <div className="flex gap-4 flex-wrap items-center">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </Card>

        <Card variant="elevated" padding="lg">
          <h2 className="text-h2 font-bold mb-4">Avatars</h2>
          <div className="flex gap-4 items-center">
            <Avatar size="sm" alt="Small User" fallback="SU" />
            <Avatar size="md" alt="Medium User" fallback="MU" />
            <Avatar size="lg" alt="Large User" fallback="LU" />
          </div>
        </Card>

        <Card variant="elevated" padding="lg">
          <h2 className="text-h2 font-bold mb-4">Search Bar</h2>
          <SearchBar placeholder="Search components..." />
        </Card>

        <Card variant="elevated" padding="lg">
          <h2 className="text-h2 font-bold mb-4">Chat List Items</h2>
          <div className="space-y-2">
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
              timestamp="2d ago"
            />
          </div>
        </Card>

        <Card variant="elevated" padding="lg">
          <h2 className="text-h2 font-bold mb-4">Modal</h2>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Open Modal
          </Button>
        </Card>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                Confirm
              </Button>
            </>
          }
        >
          <p className="text-body">
            This is an example modal with a title, content, and footer buttons.
            Click outside, press ESC, or use the buttons to close.
          </p>
        </Modal>
      </div>
    </div>
  );
}
