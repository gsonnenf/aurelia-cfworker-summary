import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_EmptyWorkspace(): Workspace {
  const id = 'emptyWorkspace';
  const chatSessions: ChatSession[] = [];
  const label = 'Empty Workspace (no chat sessions)';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

export function createMockWorkspace_EmptySession(): Workspace {
  const id = 'emptySession';
  const chatSessions = [createChatSession_Empty()];
  const label = 'Empty Session Workspace (one chat session with no chat items)';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

export function createMockWorkspace_NullSummary(): Workspace {
  const id = 'nullSummary';
  const chatSessions = [createChatSession_WithMessage('Null summary conversation')];
  const label = 'Null Summary Workspace (one chat session with no summary session)';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_WithMessage(label: string): ChatSession {
  const id = crypto.randomUUID();
  const shortDescription = '';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      `Mock user message, the only chat item in the "${label}" session of workspace-empty.mock.ts. `
        + 'It is here so the session has content while its summary is empty or missing.',
      new Date()),
  ];
  return new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
}

function createChatSession_Empty(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'Empty conversation';
  const shortDescription = '';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList: ChatItem[] = [];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Empty(chatSession);
  return chatSession;
}

function addSummarySession_Empty(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = '';
  const tags: string[] = [];
  const timestamp = new Date();
  const summaries: SummaryItem[] = [];
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
