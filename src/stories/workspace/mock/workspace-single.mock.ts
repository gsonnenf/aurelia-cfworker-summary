import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Basic(): Workspace {
  const id = crypto.randomUUID();
  const chatSessions = [createChatSession_Basic()];
  const label = 'Basic Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Basic(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'PDF export';
  const shortDescription = 'Exporting a conversation as PDF';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      'Is there any way to export a whole conversation as a PDF? I can see the Markdown '
        + 'export under the share menu, but our compliance team needs PDFs for the archive '
        + 'and I\'d rather not convert hundreds of files by hand every month.',
      new Date()),
  ];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Basic(chatSession);
  return chatSession;
}

function addSummarySession_Basic(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = 'User asks if an automated PDF export of conversations exists.';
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
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
