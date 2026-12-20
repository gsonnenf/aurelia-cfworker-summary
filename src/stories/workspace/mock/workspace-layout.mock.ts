import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Layout(): Workspace {
  const id = crypto.randomUUID();
  const chatSessions = [createChatSession_Layout()];
  const label = 'Layout Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Layout(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'Layout questions';
  const shortDescription = 'Flexbox or grid for a settings form';
  const startMessageTime = new Date('2026-11-05T14:02:00');
  const lastMessageTime = new Date('2026-11-05T14:10:00');
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      'Should the two-column settings form use flexbox or grid?',
      new Date('2026-11-05T14:02:00')),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Grid: the layout drives placement here, and it keeps the label column aligned.',
      new Date('2026-11-05T14:10:00')),
  ];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Layout(chatSession);
  return chatSession;
}

function addSummarySession_Layout(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = 'A short front-end question about building the settings page: flexbox when the '
    + 'content drives the layout, grid when the layout drives placement.';
  const tags = ['css'];
  const timestamp = new Date('2026-09-18T16:40:00Z');
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Use flexbox when content drives the layout, grid when the layout drives placement.',
      new SummaryProvenance([
        { chatItemId: chatItems[0].id },
        { chatItemId: chatItems[1].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
