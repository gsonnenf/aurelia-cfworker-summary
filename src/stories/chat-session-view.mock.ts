import { ChatSession } from '../models/ChatSession';
import { ChatItem } from '../models/ChatItem';

const chatSession = (overrides: Partial<ChatSession>): ChatSession =>
  Object.assign(ChatSession.createEmptyChatSession(), overrides);

export const createChatSessionMocks = (): ChatSession[] => [
  chatSession({
    id: 'cs1',
    label: 'Summarizer configuration',
    startMessageTime: new Date('2026-11-02T09:14:00'),
    lastMessageTime: new Date('2026-11-02T09:31:00'),
    shortDescription: 'Configuring the summarizer',
    chatItemList: [
      new ChatItem('cs1-m1', 'user',
        'Where do I configure the summarizer? The README just says "configure it".',
        new Date('2026-11-02T09:14:00')),
      new ChatItem('cs1-m2', 'assistant',
        'The defaults are environment bindings on the worker: model name, max length and temperature.',
        new Date('2026-11-02T09:16:00')),
      new ChatItem('cs1-m3', 'user',
        'So there is no config file at all?',
        new Date('2026-11-02T09:29:00')),
      new ChatItem('cs1-m4', 'assistant',
        'Correct. Any binding can be overridden per request with an options object.',
        new Date('2026-11-02T09:31:00')),
    ],
  }),
  chatSession({
    id: 'cs2',
    label: 'Layout questions',
    startMessageTime: new Date('2026-11-05T14:02:00'),
    lastMessageTime: new Date('2026-11-05T14:10:00'),
    shortDescription: 'Flexbox or grid for a settings form',
    chatItemList: [
      new ChatItem('cs2-m1', 'user',
        'Should the two-column settings form use flexbox or grid?',
        new Date('2026-11-05T14:02:00')),
      new ChatItem('cs2-m2', 'assistant',
        'Grid: the layout drives placement here, and it keeps the label column aligned.',
        new Date('2026-11-05T14:10:00')),
    ],
  }),
  chatSession({
    id: 'cs3',
    label: 'Summary caching',
    startMessageTime: new Date('2026-11-12T10:45:00'),
    lastMessageTime: new Date('2026-11-12T12:20:00'),
    shortDescription: 'Caching strategy for repeat summaries',
    chatItemList: [
      new ChatItem('cs3-m1', 'system',
        'Session started from the performance channel.',
        new Date('2026-11-12T10:45:00')),
      new ChatItem('cs3-m2', 'user',
        'Summarizing the same conversation twice takes four seconds both times. Is nothing cached?',
        new Date('2026-11-12T10:46:00')),
      new ChatItem('cs3-m3', 'assistant',
        'No prepared context is reused between requests today.',
        new Date('2026-11-12T10:52:00')),
      new ChatItem('cs3-m4', 'user',
        'What key should the cache use?',
        new Date('2026-11-12T11:40:00')),
      new ChatItem('cs3-m5', 'assistant',
        'Conversation id plus revision, stored in a shared cache so every worker benefits.',
        new Date('2026-11-12T12:20:00')),
    ],
  }),
];
