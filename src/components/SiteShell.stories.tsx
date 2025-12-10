import type { Meta, StoryObj } from '@storybook/react';
import SiteShell from './SiteShell';

const meta: Meta<typeof SiteShell> = {
  title: 'Foundations/SiteShell',
  component: SiteShell,
};

export default meta;

type Story = StoryObj<typeof SiteShell>;

export const Default: Story = {
  render: () => <SiteShell />,
};
