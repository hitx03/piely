# piely.io - Product Requirements Document (PRD)
## Modern Tech Stack Edition

**Version:** 2.0  
**Date:** January 2025  
**Status:** Ready for Development  
**Target Launch:** Q2 2025

---

## 1. Executive Summary

### Vision Statement
piely.io is an AI-powered startup accelerator that makes YC-quality guidance accessible to every founder, regardless of location, background, or network. We provide personalized journey maps, expert-backed advice, and real-time community support—all powered by cutting-edge AI and modern web technologies.

### Product Mission
Democratize startup success by combining:
- Conversational AI that never forgets
- Visual journey mapping with real founder paths
- Expert-attributed advice (not generic AI guesses)
- Real-time collaborative community
- Week-by-week execution checklists

### Key Differentiators
1. No gatekeeping — anyone can use it
2. Real expert advice — not just AI hallucinations
3. Visual, interactive journey maps
4. Persistent AI memory — mentor that knows you
5. Live community — founders helping founders

---

## 2. Product Goals & Success Metrics

### Primary Goals
- **Onboarding Completion Rate:** >70% (target: 80%)
- **Journey Map Generation:** >50% of users generate maps
- **Weekly Active Users:** >40% retention after Week 1
- **Community Engagement:** >30% of users post/comment weekly
- **Time to First Value:** <5 minutes from signup to seeing journey map

### Success Metrics (90 Days Post-Launch)
- **Users:** 1,000+ active founders
- **Journey Maps Created:** 500+
- **Community Posts:** 1,000+
- **NPS Score:** >50
- **Paid Conversion:** 10-20% of active users

---

## 3. Technical Architecture

### Modern Tech Stack

#### Frontend
- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19 (when stable)
- **Component System:** shadcn/ui + v0.dev (AI-generated components)
- **Canvas:** React Flow (interactive journey visualization)
- **Styling:** Tailwind CSS
- **Real-time:** PartyKit (collaboration & presence)

#### AI & Backend
- **AI SDK:** Vercel AI SDK (streaming responses)
- **LLM:** Google Gemini 1.5 (Flash/Pro)
- **AI Orchestration:** LangGraph (state management & workflows)
- **Memory:** LangGraph Checkpointing (persistent conversation state)
- **Vector Search:** Supabase pgvector (expert advice retrieval)
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **ORM:** Drizzle ORM (type-safe queries)
- **Caching:** Upstash Redis (rate limiting + API cache)
- **Edge Cache:** Vercel ISR + Cache-Control (for read-heavy workloads)

#### Infrastructure
- **Hosting:** Vercel (frontend + API routes)
- **Database Hosting:** Supabase Cloud
- **Real-time:** PartyKit (WebSocket infrastructure)
- **Analytics:** Plausible (privacy-friendly)
- **Error Tracking:** Sentry
- **Email:** Resend

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js 15)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ Chat UI      │  │ Journey Map  │  │ Community    │ │
│  │ (Vercel AI)  │  │ (React Flow) │  │ (PartyKit)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              API Layer (Next.js API Routes)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ /api/chat    │  │ /api/journey │  │ /api/experts │ │
│  │ (Vercel AI)  │  │ (LangGraph)  │  │ (pgvector)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Supabase   │  │  LangGraph   │  │  Upstash     │
│  (Postgres  │  │  (State +    │  │  Redis       │
│   + pgvector│  │   Memory)     │  │  (Cache)     │
│   + Auth)   │  │               │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 4. Core Features

### 4.1 Conversational Onboarding (Week 1 Priority)

**User Story:** As a founder, I want to describe my startup idea in natural language and have the AI understand my context, so I don't have to fill out boring forms.

**Technical Implementation:**
- **Vercel AI SDK** for streaming chat interface
- **LangGraph** for multi-step conversation flow
- **LangGraph Checkpointing** for persistent memory
- **Supabase** for storing onboarding data

**Flow:**
1. Founder lands on `/onboarding`
2. AI greets: "Hi! Tell me about your startup idea..."
3. Founder describes: "I'm building a SaaS for small businesses..."
4. AI asks follow-up questions (streaming responses):
   - "What stage are you at?"
   - "What's your biggest challenge?"
   - "What's your primary goal?"
5. Data extracted and stored in `founder_profiles` table
6. Onboarding complete → redirect to journey map generation

**Success Criteria:**
- Average onboarding time: <5 minutes
- Completion rate: >70%
- User satisfaction: >4.5/5

**Technical Specs:**
```typescript
// app/api/onboarding/chat/route.ts
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  const { messages, userId } = await req.json();
  
  const result = streamText({
    model: google('gemini-1.5-pro-latest'),
    messages,
    system: `You are a helpful startup mentor...`,
  });
  
  return result.toDataStreamResponse();
}
```

---

### 4.2 Journey Map Generation (Week 2 Priority)

**User Story:** As a founder, I want to see a visual roadmap of my startup journey with 3 different paths, each backed by real founder advice, so I can choose the best path for me.

**Technical Implementation:**
- **LangGraph StateGraph** for multi-step generation workflow
- **Supabase pgvector** for expert advice retrieval
- **React Flow** for interactive visualization
- **Supabase** for storing journey maps

**Flow:**
1. After onboarding, trigger journey map generation
2. LangGraph workflow:
   ```
   analyzeContext → retrieveExperts → generateBranches → layoutNodes
   ```
3. For each milestone, query pgvector for relevant expert advice
4. Generate 3 branches with 5-7 nodes each
5. Store in `journey_maps` table
6. Display in React Flow canvas

**Success Criteria:**
- Generation time: <30 seconds
- 3 branches per founder
- Each node has 2-3 expert attributions
- User satisfaction: >4.5/5

**Technical Specs:**
```typescript
// lib/langgraph/journey-generator.ts
import { StateGraph, MemorySaver } from '@langchain/langgraph';

const workflow = new StateGraph({
  nodes: {
    analyze: analyzeFounderContext,
    retrieve: retrieveExpertAdvice, // pgvector query
    generate: generateJourneyBranches,
    layout: calculateNodePositions,
  },
  edges: {
    analyze: ['retrieve'],
    retrieve: ['generate'],
    generate: ['layout'],
  },
});

const memory = new MemorySaver();
const app = workflow.compile({ checkpointer: memory });
```

---

### 4.3 Interactive Journey Canvas (Week 3 Priority)

**User Story:** As a founder, I want to interact with my journey map—zoom, pan, click nodes, switch branches—so I can explore different paths and track my progress visually.

**Technical Implementation:**
- **React Flow** for canvas rendering
- **PartyKit** for real-time collaboration (future)
- **Supabase Realtime** for progress updates
- **Drizzle ORM** for type-safe queries

**Features:**
- Zoom/pan controls
- Node click → show expert advice modal
- Branch switching (toggle between 3 paths)
- Progress indicators (colors: not_started, in_progress, completed)
- Mini-map for navigation
- Fit-to-screen button

**Success Criteria:**
- 60fps performance with 20+ nodes
- Mobile-responsive (touch gestures)
- Load time: <2 seconds
- User engagement: >5 minutes average session

**Technical Specs:**
```typescript
// components/canvas/JourneyCanvas.tsx
'use client';

import ReactFlow, { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

export function JourneyCanvas({ journeyMap }: Props) {
  const nodes: Node[] = journeyMap.branches[0].nodes.map(node => ({
    id: node.id,
    position: { x: node.x, y: node.y },
    data: { label: node.label, experts: node.experts },
    type: 'milestone',
  }));
  
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodeClick={handleNodeClick}
      fitView
    />
  );
}
```

---

### 4.4 Expert-Attributed Advice (Week 2 Priority)

**User Story:** As a founder, I want to see real advice from successful founders (not generic AI responses), so I know what actually works.

**Technical Implementation:**
- **Supabase pgvector** for semantic search
- **OpenAI text-embedding-3-small** for generating embeddings
- **Drizzle ORM** for querying expert data
- **Supabase** for storing expert profiles

**Data Model:**
```sql
CREATE TABLE expert_advice (
  id UUID PRIMARY KEY,
  expert_name TEXT NOT NULL,
  company TEXT,
  advice_text TEXT NOT NULL,
  milestone TEXT,
  category TEXT,
  source_url TEXT,
  embedding vector(1536), -- OpenAI text-embedding-3-small
  created_at TIMESTAMP
);

CREATE INDEX ON expert_advice USING ivfflat (embedding vector_cosine_ops);
```

**Flow:**
1. User clicks milestone node
2. Query pgvector: "Find expert advice for [milestone] in [category]"
3. Return top 3 matches with metadata
4. Display: Expert name, company, advice, source link
5. Cache results in Upstash Redis (5 min TTL)

**Success Criteria:**
- Query latency: <500ms
- Cache hit rate: >60%
- Expert attribution accuracy: 100%
- User trust: >4.5/5

---

### 4.5 Execution Checklists (Week 4 Priority)

**User Story:** As a founder, I want a week-by-week checklist of tasks for my chosen branch, so I know exactly what to do next.

**Technical Implementation:**
- **LangGraph** for checklist generation
- **Supabase** for storing tasks
- **Drizzle ORM** for type-safe queries
- **Supabase Realtime** for progress updates

**Features:**
- 12-week breakdown per branch
- Task completion tracking
- Progress bar
- Expert tips per task
- Time estimates
- Resource links

**Success Criteria:**
- Checklist generation: <20 seconds
- Task completion rate: >60%
- User satisfaction: >4.5/5

---

### 4.6 Real-Time Community (Week 5 Priority)

**User Story:** As a founder, I want to connect with other founders building similar things, ask questions, and get real-time help.

**Technical Implementation:**
- **PartyKit** for real-time infrastructure
- **Supabase** for storing posts/comments
- **PartyKit Presence** for online indicators
- **Drizzle ORM** for queries

**Features:**
- Real-time feed (new posts appear instantly)
- Presence indicators ("5 founders online in your category")
- Comments with real-time updates
- Category filtering
- Upvote/downvote
- Notifications

**Success Criteria:**
- Real-time latency: <100ms
- Community engagement: >30% weekly active
- Response time: <5 minutes average

---

### 4.7 Persistent AI Memory (Week 1 Priority)

**User Story:** As a founder, I want the AI to remember our past conversations, so I don't have to re-explain my situation every time.

**Technical Implementation:**
- **LangGraph Checkpointing** for conversation state
- **Supabase** for long-term storage
- **Vercel AI SDK** for chat interface

**Flow:**
1. User starts chat
2. Load previous checkpoint from LangGraph
3. Include context in system prompt
4. AI responds with full context
5. Save checkpoint after each message

**Success Criteria:**
- Context retention: 100%
- Response relevance: >4.5/5
- User satisfaction: >4.5/5

---

## 5. User Experience Flow

### Complete User Journey

```
1. Landing Page (/)
   └─> "Get Started" → Sign up with email

2. Onboarding Chat (/onboarding)
   └─> AI conversation (5 min)
   └─> Data extracted → founder_profile created

3. Journey Map Generation (/generating)
   └─> Loading state (30 sec)
   └─> Journey map generated

4. Journey Canvas (/journey/[id])
   └─> Interactive canvas
   └─> Click nodes → see expert advice
   └─> Switch branches
   └─> Track progress

5. Checklist View (/checklist/[branchId])
   └─> Week-by-week tasks
   └─> Check off tasks
   └─> See progress

6. Community Feed (/community)
   └─> Real-time posts
   └─> Ask questions
   └─> Get help

7. AI Mentor Chat (/chat)
   └─> Persistent memory
   └─> Context-aware responses
   └─> Expert advice integration
```

---

## 6. Data Models

### Core Tables (Supabase)

```sql
-- Founder Profiles
CREATE TABLE founder_profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  startup_category TEXT,
  stage TEXT,
  primary_goal TEXT,
  biggest_challenge TEXT,
  onboarding_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Journey Maps
CREATE TABLE journey_maps (
  id UUID PRIMARY KEY,
  founder_profile_id UUID REFERENCES founder_profiles(id),
  goal TEXT,
  branches JSONB, -- Array of branch objects
  selected_branch_id TEXT,
  created_at TIMESTAMP
);

-- Expert Advice (with pgvector)
CREATE TABLE expert_advice (
  id UUID PRIMARY KEY,
  expert_name TEXT NOT NULL,
  company TEXT,
  advice_text TEXT NOT NULL,
  milestone TEXT,
  category TEXT,
  source_url TEXT,
  embedding vector(1536),
  created_at TIMESTAMP
);

-- Tasks/Checklists
CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  branch_id TEXT,
  journey_map_id UUID REFERENCES journey_maps(id),
  title TEXT,
  description TEXT,
  week INTEGER,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  expert_tip TEXT,
  time_estimate_hours INTEGER,
  resources JSONB
);

-- Community Posts
CREATE TABLE community_posts (
  id UUID PRIMARY KEY,
  author_id UUID REFERENCES auth.users(id),
  title TEXT,
  content TEXT,
  category TEXT,
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMP
);

-- Conversations (for AI memory)
CREATE TABLE conversations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  messages JSONB, -- Array of message objects
  checkpoint_id TEXT, -- LangGraph checkpoint ID
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

---

## 7. API Endpoints

### Core APIs

```
POST   /api/onboarding/chat
POST   /api/journey/jobs
GET    /api/journey/jobs/[jobId]
GET    /api/journey/[id]
POST   /api/journey/[id]/select-branch
GET    /api/experts/search
GET    /api/checklist/[branchId]
POST   /api/tasks/[id]/complete
GET    /api/community/posts
POST   /api/community/posts
POST   /api/community/posts/[id]/comment
GET    /api/chat
POST   /api/chat
```

---

## 8. Technical Requirements

### Performance
- **Page Load:** <2 seconds (Lighthouse score >90)
- **API Response:** <500ms (p95)
- **Real-time Latency:** <100ms
- **Canvas FPS:** 60fps with 20+ nodes

### Scalability
- **Concurrent Users:** 1,000+ (initial)
- **Database:** Supabase (scales to 10K+ users)
- **Caching:** Upstash Redis (60%+ hit rate)
- **CDN:** Vercel Edge Network

### Security
- **Authentication:** Supabase Auth (email/password, OAuth)
- **Rate Limiting:** Upstash Redis (100 req/hour per IP)
- **RLS Policies:** Row-level security on all tables
- **API Security:** CORS, input validation, SQL injection prevention

### Monitoring
- **Error Tracking:** Sentry
- **Analytics:** Plausible
- **Logging:** Vercel Logs + Supabase Logs
- **Uptime:** >99.9%

---

## 9. Development Phases

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up Next.js 15 + Vercel AI SDK
- [ ] Implement onboarding chat
- [ ] Set up Supabase + pgvector
- [ ] Implement LangGraph checkpointing
- [ ] Basic journey map generation

### Phase 2: Core Features (Weeks 3-4)
- [ ] React Flow canvas implementation
- [ ] Expert advice retrieval (pgvector)
- [ ] Checklist generation
- [ ] Task completion tracking

### Phase 3: Community (Week 5)
- [ ] PartyKit integration
- [ ] Community feed
- [ ] Real-time presence
- [ ] Comments & upvotes

### Phase 4: Polish (Week 6)
- [ ] Performance optimization
- [ ] Mobile responsiveness
- [ ] Error handling
- [ ] Analytics integration

### Phase 5: Launch (Week 7-8)
- [ ] Beta testing (50 users)
- [ ] Bug fixes
- [ ] Documentation
- [ ] Public launch

---

## 10. Success Metrics & KPIs

### User Metrics
- **DAU/MAU Ratio:** >30%
- **Onboarding Completion:** >70%
- **Journey Map Creation:** >50%
- **Weekly Retention:** >40%
- **Community Engagement:** >30%

### Technical Metrics
- **API Latency (p95):** <500ms
- **Error Rate:** <1%
- **Uptime:** >99.9%
- **Cache Hit Rate:** >60%

### Business Metrics
- **Paid Conversion:** 10-20%
- **NPS Score:** >50
- **CAC:** <$50
- **LTV:** >$200

---

## 11. Risks & Mitigations

### Technical Risks
1. **LangGraph Complexity**
   - **Risk:** Steep learning curve
   - **Mitigation:** Start simple, iterate

2. **pgvector Performance**
   - **Risk:** Slow queries at scale
   - **Mitigation:** Indexing, caching, query optimization

3. **Real-time Scalability**
   - **Risk:** PartyKit costs at scale
   - **Mitigation:** Monitor usage, optimize connections

### Product Risks
1. **Low Engagement**
   - **Risk:** Founders don't use journey maps
   - **Mitigation:** Onboarding improvements, email reminders

2. **AI Hallucinations**
   - **Risk:** Wrong expert advice
   - **Mitigation:** Human review, source verification

---

## 12. Future Enhancements

### Phase 2 Features
- Investor matching (vector search)
- Tool integrations (Stripe, etc.)
- Mobile app (React Native)
- AI voice chat
- 3D journey visualization (Three.js)

---

## 13. Appendix

### Technology Decisions

**Why Vercel AI SDK over raw LangChain?**
- Simpler API, better Next.js integration, built-in streaming

**Why LangGraph over basic chains?**
- State management, better for multi-step workflows, checkpointing

**Why Supabase pgvector over Qdrant?**
- One less service, lower cost, SQL queries, easier maintenance

**Why React Flow over Konva?**
- Better React integration, less SSR issues, easier to maintain

**Why PartyKit over Supabase Realtime?**
- Built for collaboration, presence features, easier setup

---

## 14. Getting Started

### Prerequisites
- Node.js 20+
- Supabase account
- Vercel account
- Google API key
- OpenAI API key (for embeddings)

### Quick Start
```bash
# Clone repo
git clone https://github.com/yourusername/piely.io

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run migrations
npm run db:migrate

# Start dev server
npm run dev
```

---

**Document Owner:** Product Team  
**Last Updated:** January 2025  
**Next Review:** February 2025

---

This PRD incorporates the modern tech stack recommendations and aligns with piely.io's vision of making YC-quality startup guidance accessible to everyone.
