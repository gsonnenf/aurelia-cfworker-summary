import { ChatSession } from '../models/ChatSession';
import { ChatItem } from '../models/ChatItem';

export const createChatSessionMocks = (): ChatSession[] => [
  new ChatSession(
    'cs1',
    new Date('2026-11-02T09:14:00'),
    new Date('2026-11-02T09:31:00'),
    'Configuring the summarizer',
    'A new maintainer asks where the summarizer settings live and learns they are worker environment bindings.',
    [
      new ChatItem('cs1-m1', new Date('2026-11-02T09:14:00'), 'user',
        'Where do I configure the summarizer? The README just says "configure it".'),
      new ChatItem('cs1-m2', new Date('2026-11-02T09:16:00'), 'assistant',
        'The defaults are environment bindings on the worker: model name, max length and temperature.'),
      new ChatItem('cs1-m3', new Date('2026-11-02T09:29:00'), 'user',
        'So there is no config file at all?'),
      new ChatItem('cs1-m4', new Date('2026-11-02T09:31:00'), 'assistant',
        'Correct. Any binding can be overridden per request with an options object.'),
    ],
  ),
  new ChatSession(
    'cs2',
    new Date('2026-11-05T14:02:00'),
    new Date('2026-11-05T14:10:00'),
    'Flexbox or grid for a settings form',
    'A quick layout question about building a two-column form with labels of varying length.',
    [
      new ChatItem('cs2-m1', new Date('2026-11-05T14:02:00'), 'user',
        'Should the two-column settings form use flexbox or grid?'),
      new ChatItem('cs2-m2', new Date('2026-11-05T14:10:00'), 'assistant',
        'Grid: the layout drives placement here, and it keeps the label column aligned.'),
    ],
  ),
  new ChatSession(
    'cs3',
    new Date('2026-11-12T10:45:00'),
    new Date('2026-11-12T12:20:00'),
    'Caching strategy for repeat summaries',
    'The team works through why repeat requests are slow and agrees on caching the preparation stage.',
    [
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
  ),
];
