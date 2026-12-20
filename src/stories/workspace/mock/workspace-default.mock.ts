import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_Default(): Workspace {
  const id = 'default';
  const chatSessions = [
    createChatSession_Default1(),
    createChatSession_Default2(),
    createChatSession_Default3(),
    createChatSession_Default4(),
  ];
  const label = 'Default Workspace (workspace-default.mock.ts)';
  const description = 'Mock workspace with four chat sessions covering a system-prompted '
    + 'conversation, a lone assistant message, an empty session and a single exchange.';
  return new Workspace(id, chatSessions, label, description);
}

function createChatSession_Default1(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'label:Session1-System prompt+two exchanges';
  const description = 'chat: Mock session 1 of workspace-default: five chat items, two summary items';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'system',
      'Mock system prompt, chat item 1 of 5 in session 1 of workspace-default.mock.ts. In a '
        + 'real session this message would carry the instructions given to the assistant '
        + 'before the conversation starts. It is here so components can be checked against a '
        + 'session that opens with a system message rather than a user message.',
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'Mock user message, chat item 2 of 5 in session 1 of workspace-default.mock.ts. It '
        + 'stands in for the first question a user asks after the system prompt, and opens '
        + 'the first of the two user and assistant exchanges in this session.',
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Mock assistant response, chat item 3 of 5 in session 1 of workspace-default.mock.ts. '
        + 'It answers chat item 2 and closes the first exchange. Together with the system '
        + 'prompt and that question, it is the source for summary item 1 of this session.\n\n'
        + 'This second paragraph exists so the response spans more than one paragraph, which '
        + 'lets views be checked for how they wrap and space multi-paragraph messages.',
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'Mock user follow-up, chat item 4 of 5 in session 1 of workspace-default.mock.ts. It '
        + 'opens the second exchange and represents a user continuing the conversation after '
        + 'the first answer.',
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Mock assistant response, chat item 5 of 5 in session 1 of workspace-default.mock.ts. '
        + 'It answers chat item 4, closes the second exchange and ends the session. Together '
        + 'with that follow-up, it is the source for summary item 2 of this session.',
      new Date()),
  ];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_Default1(chatSession);
  return chatSession;
}

function addSummarySession_Default1(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = 'summary: Mock summary session for session 1 of workspace-default.mock.ts: a system '
    + 'prompt followed by two user and assistant exchanges, summarized in two items.';
  const tags = ['mock', 'default', 'session-1'];
  const timestamp = new Date();
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Mock summary item 1 of 2 in session 1 of workspace-default.mock.ts, standing in for a '
        + 'summary of the system prompt and the first user and assistant exchange. Its '
        + 'provenance points at chat items 1, 2 and 3 of the session, so views can show a '
        + 'summary that draws on three whole messages including a system message.',
      new SummaryProvenance([
        { chatItemId: chatItems[0].id },
        { chatItemId: chatItems[1].id },
        { chatItemId: chatItems[2].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 2,
      'Mock summary item 2 of 2 in session 1 of workspace-default.mock.ts, standing in for a '
        + 'summary of the second user and assistant exchange that ends the session. Its '
        + 'provenance points at chat items 4 and 5 of the session, giving views a second '
        + 'item whose sources do not overlap with those of the first.',
      new SummaryProvenance([
        { chatItemId: chatItems[1].id }, //double refence to chat item test.
        { chatItemId: chatItems[3].id },
        { chatItemId: chatItems[4].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}

function createChatSession_Default2(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'label:Session2-Single assistant message';
  const description = 'chat: Mock session 2 of workspace-default: one assistant chat item, one summary item';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Mock assistant message, the only chat item in session 2 of workspace-default.mock.ts. '
        + 'It represents a session that contains assistant output with no visible user prompt, '
        + 'such as a generated report or a notification. It lets views be checked against a '
        + 'session whose first and only message comes from the assistant.',
      new Date()),
  ];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_Default2(chatSession);
  return chatSession;
}

function addSummarySession_Default2(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = 'summary: Mock summary session for session 2 of workspace-default.mock.ts: one '
    + 'assistant message summarized in one item.';
  const tags = ['mock', 'default', 'session-2'];
  const timestamp = new Date();
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Mock summary item 1 of 1 in session 2 of workspace-default.mock.ts, standing in for a '
        + 'summary of a session that holds a single assistant message and nothing else. Its '
        + 'provenance points at that one chat item, so views can show a summary whose only '
        + 'source is assistant output rather than a user question.',
      new SummaryProvenance([{ chatItemId: chatItems[0].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}

function createChatSession_Default3(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'label:Session3-Empty session';
  const description = 'chat: Mock session 3 of workspace-default: no chat items, no summary items';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList: ChatItem[] = [];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_Default3(chatSession);
  return chatSession;
}

function addSummarySession_Default3(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = '';
  const tags: string[] = [];
  const timestamp = new Date();

  const summaries: SummaryItem[] = [];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}

function createChatSession_Default4(): ChatSession {
  const id = crypto.randomUUID();
  const label = 'label:Session4-Single exchange';
  const description = 'chat: Mock session 4 of workspace-default: two chat items, one summary item';
  const startMessageTime = new Date();
  const lastMessageTime = new Date();
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'user',
      'Mock user message, chat item 1 of 2 in session 4 of workspace-default.mock.ts. It '
        + 'stands in for a single question that starts a short session with no system prompt.',
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Mock assistant response, chat item 2 of 2 in session 4 of workspace-default.mock.ts. '
        + 'It answers chat item 1 and ends the session, making this the smallest complete '
        + 'user and assistant exchange in the workspace.',
      new Date()),
  ];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_Default4(chatSession);
  return chatSession;
}

function addSummarySession_Default4(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = 'summary: Mock summary session for session 4 of workspace-default.mock.ts: one user '
    + 'and assistant exchange summarized in one item.';
  const tags = ['session-4'];
  const timestamp = new Date();
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1,
      'Mock summary item 1 of 1 in session 4 of workspace-default.mock.ts, standing in for a '
        + 'summary of one user question and the assistant answer that follows it. Its '
        + 'provenance points at both chat items of the session, so views can show the '
        + 'simplest case of a summary drawn from a full exchange.',
      new SummaryProvenance([
        { chatItemId: chatItems[0].id },
        { chatItemId: chatItems[1].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}
