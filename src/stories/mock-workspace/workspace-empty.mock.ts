import { ChatItem } from '../../models/ChatItem';
import { ChatSession } from '../../models/ChatSession';
import { SummaryItem } from '../../models/SummaryItem';
import { SummarySession } from '../../models/SummarySession';
import { Workspace } from '../../models/Workspace';

export function createMockWorkspace_Empty(): Workspace {
  const id = crypto.randomUUID();
  const chatSessions = [createChatSession_Empty()];
  const label = 'Empty Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Empty(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'Empty conversation';
  const shortDescription = '';
  const startMessageTime = new Date('2026-09-24T09:05:00Z');
  const lastMessageTime = new Date('2026-09-24T09:05:00Z');
  const chatItemList: ChatItem[] = [];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Empty(chatSession);
  return chatSession;
}

function addSummarySession_Empty(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = '';
  const tags: string[] = [];
  const timestamp = new Date('2026-09-24T09:05:00Z');

  const summaries: SummaryItem[] = [];
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
