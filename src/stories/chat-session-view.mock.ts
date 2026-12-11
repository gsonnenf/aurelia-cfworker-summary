import { ChatSession } from '../models/ChatSession';
import { ChatItem } from '../models/ChatItem';

const chatSession = (overrides: Partial<ChatSession>): ChatSession =>
  Object.assign(ChatSession.createEmptyChatSession(), overrides);

export const createChatSessionMocks = (): ChatSession[] => [
  chatSession({
    id: 'cs1',
    startMessageTime: new Date('2026-11-02T09:14:00'),
    lastMessageTime: new Date('2026-11-02T09:31:00'),
    shortDescription: 'Configuring the summarizer',
    chatItemList: [
      new ChatItem('cs1-m1', new Date('2026-11-02T09:14:00'), 'user',
        'Where do I configure the summarizer? The README just says "configure it".'),
      new ChatItem('cs1-m2', new Date('2026-11-02T09:16:00'), 'assistant',
        'The defaults are environment bindings on the worker: model name, max length and temperature.'),
      new ChatItem('cs1-m3', new Date('2026-11-02T09:29:00'), 'user',
        'So there is no config file at all?'),
      new ChatItem('cs1-m4', new Date('2026-11-02T09:31:00'), 'assistant',
        'Correct. Any binding can be overridden per request with an options object.'),
    ],
  }),
  chatSession({
    id: 'cs2',
    startMessageTime: new Date('2026-11-05T14:02:00'),
    lastMessageTime: new Date('2026-11-05T14:10:00'),
    shortDescription: 'Flexbox or grid for a settings form',
    chatItemList: [
      new ChatItem('cs2-m1', new Date('2026-11-05T14:02:00'), 'user',
        'Should the two-column settings form use flexbox or grid?'),
      new ChatItem('cs2-m2', new Date('2026-11-05T14:10:00'), 'assistant',
        'Grid: the layout drives placement here, and it keeps the label column aligned.'),
    ],
  }),
  chatSession({
    id: 'cs3',
    startMessageTime: new Date('2026-11-12T10:45:00'),
    lastMessageTime: new Date('2026-11-12T12:20:00'),
    shortDescription: 'Caching strategy for repeat summaries',
    chatItemList: [
      new ChatItem('cs3-m1', new Date('2026-11-12T10:45:00'), 'system',
        'Session started from the performance channel.'),
      new ChatItem('cs3-m2', new Date('2026-11-12T10:46:00'), 'user',
        'Summarizing the same conversation twice takes four seconds both times. Is nothing cached?'),
      new ChatItem('cs3-m3', new Date('2026-11-12T10:52:00'), 'assistant',
        'No prepared context is reused between requests today.'),
      new ChatItem('cs3-m4', new Date('2026-11-12T11:40:00'), 'user',
        'What key should the cache use?'),
      new ChatItem('cs3-m5', new Date('2026-11-12T12:20:00'), 'assistant',
        'Conversation id plus revision, stored in a shared cache so every worker benefits.'),
    ],
  }),
];
