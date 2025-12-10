# UI Component Library

This directory contains the reusable UI components for the piely.io application, built with React, TypeScript, and Tailwind CSS.

## Components

### Button
A versatile button component with three variants:
- **Primary**: Main call-to-action button with orange background
- **Secondary**: Subtle button with border and transparent background
- **Icon**: Circular button for icon-only interactions

**Props:**
- `variant`: 'primary' | 'secondary' | 'icon' (default: 'primary')
- All standard button HTML attributes

### Avatar
User avatar component with automatic fallback to initials.

**Props:**
- `src`: Image URL (optional)
- `alt`: Alt text for accessibility
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `fallback`: Custom fallback text (defaults to first letter of alt)

### SearchBar
Search input with integrated search icon.

**Props:**
- `onSearch`: Callback fired when input value changes
- All standard input HTML attributes

### ChatListItem
List item component for chat/conversation history.

**Props:**
- `title`: Chat title (required)
- `preview`: Preview text (optional)
- `timestamp`: Timestamp string (optional)
- `selected`: Boolean to indicate selected state
- `onClick`: Click handler

### Card
Container component with shadow and padding variants.

**Props:**
- `variant`: 'default' | 'elevated' (default: 'default')
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- All standard div HTML attributes

### Modal
Modal dialog component with backdrop and escape key support.

**Props:**
- `isOpen`: Boolean to control visibility (required)
- `onClose`: Close handler (required)
- `title`: Modal title (optional)
- `footer`: Footer content (optional)
- All standard div HTML attributes

## Design Tokens

Design tokens are defined in `src/styles/tokens.css` and integrated into Tailwind via `tailwind.config.ts`:

- **Typography**: Helvetica Neue, with sizes from 11px (labels) to 18px (H1)
- **Colors**: Primary palette (black, orange, blue, peach), gray scale, semantic colors
- **Spacing**: Scale from 8px to 32px
- **Radii**: 8px (sm), 12px (md), 20px (lg), 50% (full)
- **Shadows**: Card and elevated variants

## Testing

All components have comprehensive unit tests using Jest and React Testing Library.

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

Coverage reports are generated in `tests/coverage/`.

**Current Coverage:** 100% statements, 100% functions, 100% lines, >90% branches

## Storybook

Storybook stories are provided for all components to facilitate visual development and documentation.

**Known Issue:** Storybook build currently has TypeScript compilation issues with Next.js 15 and Storybook 8.6.14. This is a known compatibility issue. The stories are written and ready, but require either:
1. Upgrading to a compatible Storybook version when available
2. Downgrading Next.js to version 14
3. Using alternative tooling for component development

To attempt running Storybook:
```bash
npm run storybook
```

## Accessibility

All components follow WCAG 2.1 AA accessibility guidelines:
- Semantic HTML elements
- ARIA attributes where needed
- Keyboard navigation support
- Focus indicators
- Screen reader compatibility

## Usage Example

```tsx
import { Button, Card, Avatar } from '@/components/ui';

function MyComponent() {
  return (
    <Card variant="elevated" padding="lg">
      <div className="flex items-center gap-4">
        <Avatar src="/avatar.jpg" alt="John Doe" size="lg" />
        <div>
          <h2>John Doe</h2>
          <Button variant="primary" onClick={handleClick}>
            View Profile
          </Button>
        </div>
      </div>
    </Card>
  );
}
```

## Integration with App Router

These components are ready to be imported and used in Next.js App Router pages and layouts. Simply import from `@/components/ui` or the full path.
