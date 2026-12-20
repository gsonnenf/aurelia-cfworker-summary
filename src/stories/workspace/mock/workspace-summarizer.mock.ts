import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Summarizer(): Workspace {
  const id = crypto.randomUUID();
  const chatSessions = [createChatSession_Summarizer()];
  const label = 'Summarizer Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Summarizer(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'Summarizer configuration';
  const shortDescription = 'Configuring the summarizer';
  const startMessageTime = new Date('2026-11-02T09:14:00');
  const lastMessageTime = new Date('2026-11-02T09:31:00');
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      'Where do I configure the summarizer? The README just says "configure it".',
      new Date('2026-11-02T09:14:00')),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'The defaults are environment bindings on the worker: model name, max length and temperature.',
      new Date('2026-11-02T09:16:00')),
    new ChatItem(crypto.randomUUID(), 'user',
      'So there is no config file at all?',
      new Date('2026-11-02T09:29:00')),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Correct. Any binding can be overridden per request with an options object.',
      new Date('2026-11-02T09:31:00')),
  ];
  const chatSession = new ChatSession(chatItemList, id, label, shortDescription, startMessageTime, lastMessageTime);
  addSummarySession_Summarizer(chatSession);
  return chatSession;
}

function addSummarySession_Summarizer(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const overview = 'A new maintainer asks where the summarizer\'s settings live, then finds they '
    + 'are worker environment bindings that each request can override. The README is out '
    + 'of date and needs a fix.';
  const tags = ['config', 'onboarding'];
  const timestamp = new Date('2026-09-12T10:15:00Z');
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Asks where the summarizer\'s settings are configured.',
      new SummaryProvenance([{ chatItemId: chatItems[0].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 2,
      'Defaults are worker environment bindings, overridable per request.',
      new SummaryProvenance([
        { chatItemId: chatItems[1].id },
        { chatItemId: chatItems[2].id },
        { chatItemId: chatItems[3].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, summaries, id, overview, tags, timestamp);
}
