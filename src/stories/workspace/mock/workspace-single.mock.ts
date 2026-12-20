import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Single(): Workspace {
  const id = 'single';
  const chatSessions = [createChatSession_Single()];
  const label = 'Single Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Single(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'label: PDF export';
  const description = 'chat: Exporting a conversation as PDF';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      'Is there any way to export a whole conversation as a PDF? I can see the Markdown '
        + 'export under the share menu, but our compliance team needs PDFs for the archive '
        + 'and I\'d rather not convert hundreds of files by hand every month.',
      new Date()),
  ];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_Single(chatSession);
  return chatSession;
}

function addSummarySession_Single(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = 'summary: User asks if an automated PDF export of conversations exists.';
  const tags = ['export'];
  const timestamp = new Date();
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Asks how to export a conversation as PDF; only Markdown export exists today.',
      new SummaryProvenance([{ chatItemId: chatItems[0].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}
