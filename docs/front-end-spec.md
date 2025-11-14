# piely.io UI/UX Specification

## Introduction
This document defines the user experience goals, information architecture, user flows, and visual design specifications for piely.io's user interface. It serves as the foundation for visual design and frontend development, ensuring a cohesive and user-centered experience.

## Overall UX Goals & Principles

### Target User Personas
- Founder (Early-stage): needs fast clarity and guidance without forms.
- Power Founder: demands efficiency, shortcuts, and deeper expert context.
- Casual Founder: prefers guided flows and clear next steps.
- Administrator: moderates community, oversees content quality and safety.

### Usability Goals
- Time to First Value under 5 minutes from signup to first journey map.
- Onboarding completion rate above 70% with streaming conversational guidance.
- Journey map generation for at least 50% of users with clear branch choices.
- Minimize friction: reduce clicks and cognitive load in high-frequency tasks.
- Error prevention with clear validation and confirmations for destructive actions.

### Design Principles
- Clarity over cleverness: prioritize understandable copy and visuals.
- Progressive disclosure: reveal complexity only when needed.
- Consistent patterns: unify components and interactions across flows.
- Mobile-first responsiveness with accessible controls and readable typography.
- Performance-aware UI: fast feedback, streaming updates, and responsive canvases.

## Change Log
| Date | Version | Description | Author |
|---|---|---|---|
| 2025-11-14 | 0.1 | Initial UX spec scaffold | Sally (UX Expert) |

## Information Architecture (IA)

### Site Map / Screen Inventory
```mermaid
graph TD
  A[Home] --> B[Onboarding]
  A --> C[Journey]
  A --> D[Community]
  A --> E[Experts]
  A --> F[Account]

  B --> C
  C --> C1[Journey Map]
  C --> C2[Checklist Tasks]
  C1 --> C1a[Branch View]

  D --> D1[Feed]
  D --> D2[Post Detail]
  D2 --> D3[Comments]

  E --> E1[Browse]
  E --> E2[Search]

  F --> F1[Profile]
  F --> F2[Settings]
  F --> F3[Billing]
```

### Navigation Structure
**Primary Navigation:** Journey, Community, Experts

**Secondary Navigation:** Account menu with Profile, Settings, Billing

**Breadcrumb Strategy:** Minimal at top-level; show within nested pages like Journey detail and Community posts

## User Flows

### Conversational Onboarding
**User Goal:** Describe the startup in natural language and complete onboarding quickly.

**Entry Points:** `/onboarding` from Home or after signup.

**Success Criteria:** <5 minutes to completion; data captured for journey generation.

```mermaid
graph TD
  A[Start Onboarding] --> B[AI Greets]
  B --> C[User Describes Startup]
  C --> D[Follow-up Questions]
  D --> E[Extract Key Data]
  E --> F[Save Founder Profile]
  F --> G[Onboarding Complete]
  G --> H[Redirect to Journey]
```

**Edge Cases & Error Handling:**
- Network interruption during stream → resume conversation gracefully.
- Ambiguous answers → request clarification with friendly prompts.
- Auth token expired → re-auth modal without losing context.

### Journey Map Generation
**User Goal:** Generate a visual roadmap with 3 branches, each backed by expert advice.

**Entry Points:** Auto-trigger after onboarding; manual trigger from Journey page.

**Success Criteria:** 3 branches; 5–7 nodes per branch; expert attributions present.

```mermaid
graph TD
  A[Trigger Generation] --> B[Analyze Founder Context]
  B --> C[Retrieve Expert Advice]
  C --> D[Generate Branches]
  D --> E[Layout Nodes]
  E --> F[Save Journey Map]
  F --> G[Render in Canvas]
```

**Edge Cases & Error Handling:**
- Advice retrieval returns low confidence → fallback to generic milestones.
- Layout collisions → auto-resolve node positions.
- Generation timeout → show progress and retry option.

### Community Posting & Comments
**User Goal:** Share updates and engage with comments in a realtime feed.

**Entry Points:** Community page; post detail; quick composer.

**Success Criteria:** Posts created; comments visible; presence indicators update.

```mermaid
graph TD
  A[Open Community] --> B[View Feed]
  B --> C[Compose Post]
  C --> D[Publish]
  D --> E[Realtime Update]
  B --> F[Open Post Detail]
  F --> G[Add Comment]
  G --> E
```

**Edge Cases & Error Handling:**
- Rate limit exceeded → informative message and cooldown.
- Content moderation flags → admin review flow.
- Offline → queue post/comment for later sync.

### Experts Advice Retrieval
**User Goal:** Browse or search expert-attributed advice by milestone or category.

**Entry Points:** Experts page; contextual nodes in Journey.

**Success Criteria:** Relevant advice items shown with source attribution.

```mermaid
graph TD
  A[Open Experts] --> B[Browse]
  A --> C[Search]
  B --> D[Filter by Milestone]
  C --> E[Query by Category]
  D --> F[View Advice]
  E --> F
  F --> G[Open Source]
```

**Edge Cases & Error Handling:**
- No results → suggest alternative filters.
- Slow queries → cache recent requests and indicate loading.
- Source URL unavailable → show citation without link.

## Wireframes & Mockups

**Primary Design Files:** TBD (Figma/Sketch/Miro link)

### Key Screen Layouts

#### Onboarding
**Purpose:** Capture founder context via conversational chat.

**Key Elements:**
- Chat stream with typing indicators
- Prompt suggestions and quick replies
- Progress indicator and CTA to Journey

**Interaction Notes:** Streaming responses; resume on network recovery.

**Design File Reference:** TBD

#### Journey Map
**Purpose:** Visualize 3 branches with nodes and expert attributions.

**Key Elements:**
- React Flow canvas with zoom/pan
- Branch selector and node details panel
- Generate/regenerate actions

**Interaction Notes:** Collision avoidance; smooth transitions.

**Design File Reference:** TBD

#### Community Feed
**Purpose:** Share updates, view posts, and comment in realtime.

**Key Elements:**
- Feed list with presence indicators
- Composer with draft state
- Post detail with threaded comments

**Interaction Notes:** Rate limit feedback; offline queueing.

**Design File Reference:** TBD

#### Experts
**Purpose:** Browse/search advice by milestone/category with attribution.

**Key Elements:**
- Filters and search
- Advice cards with source
- Contextual link-out from Journey nodes

**Interaction Notes:** Loading states and cached results.

**Design File Reference:** TBD

### Chat History Dividers
**Labels:** TODAY, YESTERDAY (uppercase)

**Style:** Font size 11px; color `#999999`; padding `16px 0 8px 0`
 
## Component Library / Design System
 
**Design System Approach:** Adopt shadcn/ui with Tailwind CSS; extend with custom components for chat, canvas, and community. Use consistent design tokens (color, spacing, typography) and prioritize accessibility (focus states, ARIA, semantic HTML).
 
### Core Components
 
#### Chat Message
 **Purpose:** Display AI/user messages with status and metadata.
 
 **Variants:** user, ai, system
 
 **States:** streaming, delivered, error, retry
 
 **Usage Guidelines:** Max width for readability; show typing indicator; support copy-to-clipboard.
 
#### Chat Composer
 **Purpose:** Compose messages with quick prompts and attachments.
 
 **Variants:** basic, with-suggestions, with-attachments
 
 **States:** idle, sending, disabled
 
 **Usage Guidelines:** Enter to send with modifier for newline; clear error feedback.
 
#### Journey Canvas
 **Purpose:** Visualize branches and nodes with interactions.
 
 **Variants:** branch-view, overview
 
 **States:** loading, interactive, node-selected
 
 **Usage Guidelines:** Enable zoom/pan; keyboard navigation for node focus; maintain 60fps interactions.
 
#### Branch Selector
 **Purpose:** Switch between journey branches.
 
 **Variants:** tabs, dropdown
 
 **States:** active, disabled
 
 **Usage Guidelines:** Persist selection; label branches clearly.
 
#### Node Detail Panel
 **Purpose:** Show node details and expert attributions.
 
 **Variants:** drawer, modal
 
 **States:** loading, expanded
 
 **Usage Guidelines:** Include links to sources; provide actions (mark done, add notes).
 
#### Advice Card
 **Purpose:** Present expert advice with source attribution.
 
 **Variants:** compact, full
 
 **States:** loading, saved
 
 **Usage Guidelines:** Emphasize expert name; show category/milestone chips.
 
#### Community Post
 **Purpose:** Display post content with engagement.
 
 **Variants:** feed-item, detail
 
 **States:** draft, published
 
 **Usage Guidelines:** Support reactions; show presence indicators.
 
#### Comment Thread
 **Purpose:** Show threaded comments with realtime updates.
 
 **Variants:** flat, nested
 
 **States:** new, edited
 
 **Usage Guidelines:** Collapse long threads; accessible controls for reply.
 
#### Navigation Bar
**Purpose:** Primary navigation across Journey, Community, Experts.
 
 **Variants:** top, side
 
 **States:** active, collapsed
 
**Usage Guidelines:** Keep labels short; maintain responsive behavior.

#### Modal
**Purpose:** Confirm destructive actions and present focused tasks.
 
 **Variants:** confirm, form
 
 **States:** open, busy
 
**Usage Guidelines:** Trap focus; clear primary/secondary actions.

#### Button
**Purpose:** Trigger primary and secondary actions.

**Variants:** primary, secondary, icon

**States:** idle, hover, pressed, disabled

**Usage Guidelines:**
- Primary: background `#4A9FD8`, text `#FFFFFF`, border-radius `20px`, padding `10px 20px`
- Secondary: transparent background, `1px solid #DDDDDD`, border-radius `8px`, padding `8px 16px`
- Icon: size `40px`, border-radius `50%`

#### Chat List Item
**Purpose:** Display conversation summary in history/sidebar.

**Variants:** default, hover

**States:** selected

**Usage Guidelines:** Height `60–70px`, padding `12px 16px`, border-radius `12px`, background `#FFFFFF`, hover `#F8F8F8`

#### Search Bar
**Purpose:** Search within experts/advice and community.

**Variants:** default

**States:** focused, disabled

**Usage Guidelines:** Height `40px`, border-radius `20px`, background `#FFFFFF`, border `1px solid #E8E8E8`

## Branding & Style Guide

### Visual Identity
**Brand Guidelines:** TBD

### Color Palette
| Color Type | Hex Code | Usage |
|---|---|---|
| Black | #000000 | Primary text, icons |
| Orange | #FF8533 | Primary actions, accents (e.g., New Chat) |
| Blue | #4A9FD8 | Secondary actions, links |
| Peach/Beige | #F5E6D8 | Backgrounds, cards |
| Light Gray | #E8E8E8 | Dividers, secondary backgrounds |
| Text Secondary | #999999 | Secondary text |
| Text Tertiary | #CCCCCC | Tertiary text |

### Typography
#### Font Families
- Primary: Helvetica Neue
- Labels: Uppercase style for section dividers
- Monospace: Roboto Mono

#### Type Scale
| Element | Size | Weight | Line Height |
|---|---|---|---|
| H1 | 18px | 700 | 24px |
| H2 | 16px | 700 | 22px |
| Body | 15px | 400 | 22px |
| Caption | 13px | 400 | 18px |
| Timestamp | 12px | 400 | 16px |

### Iconography
**Icon Style:** Outlined

**Sizes:** Small 16px, Medium 20px, Large 24px

**Usage Guidelines:** Consistent stroke width; meaningful labels and alt text; avoid decorative-only icons without context.

### Spacing & Layout
**Grid System:** 12-column responsive grid; sidebar width 320px

**Spacing Scale:** Padding — 8px, 12px, 16px, 24px; Margins — 12px item, 24px section

**Border Radius:** 8px (small), 12px (medium), 20px (large), 50% (full)

**Shadows:** Card `0 2px 8px rgba(0, 0, 0, 0.08)`, Elevated `0 4px 16px rgba(0, 0, 0, 0.12)`

## Accessibility Requirements

### Compliance Target
**Standard:** WCAG 2.1 AA

### Key Requirements
**Visual:**
- Color contrast ratios meet AA minimums for text and UI elements
- Focus indicators are visible and consistent
- Text sizing supports user preference scaling without layout breakage

**Interaction:**
- Full keyboard navigation for interactive components
- Screen reader support with semantic HTML and ARIA where needed
- Touch targets sized appropriately for mobile interactions

**Content:**
- Alternative text for meaningful images and icons
- Logical heading structure and landmarks
- Clear, associated form labels and error messages

### Testing Strategy
Manual: Keyboard-only navigation, focus order checks, screen reader passes (NVDA/VoiceOver)

Automated: Integrate axe-core and Lighthouse accessibility audits in CI; enforce lint rules for common violations

## Responsiveness Strategy

### Breakpoints
| Breakpoint | Min Width | Max Width | Target Devices |
|---|---|---|---|
| Mobile | 0px | 639px | Phones |
| Tablet | 640px | 1023px | Small tablets, large phones |
| Desktop | 1024px | 1279px | Laptops, standard monitors |
| Wide | 1280px | 1535px+ | Large/hi‑res monitors |

### Adaptation Patterns
**Layout Changes:** Single column on mobile; 2–3 columns on tablet/desktop; canvas uses available width with safe margins.

**Navigation Changes:** Bottom sheet/tab actions on mobile; sidebar/navigation bar on desktop.

**Content Priority:** Show essential actions and next step first on mobile; expand context and details progressively on larger screens.

**Interaction Changes:** Replace hover with explicit affordances on touch; larger hit targets; avoid scroll‑jacking.

## Animation & Micro-interactions

### Motion Principles
Subtle, purposeful motion that reinforces hierarchy and causality. Prefer 150–250ms durations, ease-out for entrances and ease-in for exits. Respect reduced motion preferences.

### Key Animations
- **Chat: Message Appear:** Fade + slide-up small (Duration: 180ms, Easing: ease-out)
- **Chat: Typing Indicator:** Pulse opacity/scale subtly (Duration: 800ms, Easing: ease-in-out)
- **Canvas: Node Hover:** Scale 1.02 + shadow emphasize (Duration: 120ms, Easing: ease-out)
- **Canvas: Branch Switch:** Crossfade layouts with minimal motion (Duration: 220ms, Easing: ease-out)
- **Buttons:** Press ripple or depth change (Duration: 120ms, Easing: ease-out)
- **Feed: Optimistic Insert:** Slide-down + highlight (Duration: 160ms, Easing: ease-out)

## Performance Considerations

### Performance Goals
- Page Load: <2.0s on standard mobile network
- Interaction Response: <100ms for common actions
- Animation: 60fps sustained during canvas interactions

### Design Strategies
- Skeletons and streaming for chat and data-heavy views
- Virtualize long lists (feed, advice) and defer offscreen content
- Lazy‑load canvas features; precompute node layouts server‑side
- Optimize images and icons; prefer SVG and Tailwind utilities
- Cache advice queries and debounced search; avoid jank
- Minimize reflows with transform‑based animations

## Next Steps

### Immediate Actions
1. Review this specification with stakeholders
2. Create initial Figma frames for key screens and link in this doc
3. Prepare handoff to Frontend Architecture for component specs
4. Set up accessibility testing plan and CI checks
5. Validate PRD alignment and capture open questions

### Design Handoff Checklist
- All user flows documented
- Component inventory complete
- Accessibility requirements defined
- Responsive strategy clear
- Brand guidelines incorporated
- Performance goals established

## Checklist Results
Overall Status: PASS

Pass Rates by Item
- ✅ All user flows documented (Onboarding, Journey, Community, Experts)
- ✅ Component inventory complete (core components listed with variants/states)
- ✅ Accessibility requirements defined (WCAG 2.1 AA with testing strategy)
- ✅ Responsive strategy clear (breakpoints and adaptation patterns)
- ✅ Brand guidelines incorporated (design system integrated: typography, colors, spacing, components)
- ✅ Performance goals established (budgets and strategies)

Recommendations
- Link to design system source JSON; propagate tokens into Tailwind config and global CSS variables
- Link Figma frames for key screens and annotate interaction details
- Add QA acceptance criteria per flow (onboarding TTFV <5m, generation <30s)
- Include microcopy standards and error messaging guide
- Add test plan outline (unit, accessibility, and critical path E2E)