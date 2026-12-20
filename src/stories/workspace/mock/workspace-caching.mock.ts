import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Caching(): Workspace {
  const id = crypto.randomUUID();
  const chatSessions = [createChatSession_Caching()];
  const label = 'Caching Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Caching(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'Caching strategy';
  const shortDescription = 'Caching strategy for repeat summaries';
  const startMessageTime = new Date('2026-11-12T10:45:00');
  const lastMessageTime = new Date('2026-11-12T12:20:00');
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'system',
      'Session started from the performance channel.',
      new Date('2026-11-12T10:45:00')),
    new ChatItem(crypto.randomUUID(), 'user',
      'Summarizing the same conversation twice takes four seconds both times. Is nothing cached?',
      new Date('2026-11-12T10:46:00')),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'No prepared context is reused between requests today.',
      new Date('2026-11-12T10:52:00')),
    new ChatItem(crypto.randomUUID(), 'user',
      'What key should the cache use?',
      new Date('2026-11-12T11:40:00')),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Conversation id plus revision, stored in a shared cache so every worker benefits.',
      new Date('2026-11-12T12:20:00')),
  ];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Caching(chatSession);
  return chatSession;
}

function addSummarySession_Caching(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = 'The team works out why repeat summary requests are slow and agrees to cache the '
    + 'preparation stage in a shared store, keyed on conversation ID plus revision. Cache '
    + 'warming and partial reuse wait until there is usage data.';
  const tags = ['performance', 'caching'];
  const timestamp = new Date('2026-09-26T14:20:00Z');
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Repeat requests are slow because no prepared context is reused.',
      new SummaryProvenance([
        { chatItemId: chatItems[1].id },
        { chatItemId: chatItems[2].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 2,
      'Cache the preparation stage, keyed on conversation id plus revision, in a shared store.',
      new SummaryProvenance([
        { chatItemId: chatItems[3].id },
        { chatItemId: chatItems[4].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 3,
      'Cache warming and partial reuse are deferred until there is usage data.',
      new SummaryProvenance([{ chatItemId: chatItems[4].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
