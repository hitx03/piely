export type TaskStatus = "not_started" | "in_progress" | "completed";

export interface FounderProfile {
  id: string;
  userId: string;
  stage: string;
  goals: Record<string, any>;
  biggestChallenge?: string;
  createdAt: string;
}

export interface JourneyNode {
  id: string;
  label: string;
  experts: { name: string; sourceUrl?: string }[];
  x: number;
  y: number;
}

export interface JourneyMap {
  id: string;
  userId: string;
  branches: { id: string; nodes: JourneyNode[] }[];
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  category?: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
}

export interface ChecklistTask {
  id: string;
  userId: string;
  branchId: string;
  title: string;
  description?: string;
  weekIndex: number;
  status: TaskStatus;
  tips?: string;
  createdAt: string;
}

export interface ConversationCheckpoint {
  id: string;
  userId: string;
  sessionId: string;
  state: Record<string, any>;
  createdAt: string;
}

export interface UserProgress {
  userId: string;
  journeyId: string;
  progressPercent: number;
  lastUpdated: string;
}

export interface ApiErrorDetails {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
  requestId: string;
}

export interface ApiError {
  error: ApiErrorDetails;
}