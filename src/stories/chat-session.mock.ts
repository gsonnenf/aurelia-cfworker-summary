import { ChatItem } from '../models/ChatItem';
import { ChatSession } from '../models/ChatSession';
import { SummaryItem } from '../models/SummaryItem';
import { SummarySession } from '../models/SummarySession';

type SummaryOverrides = Partial<Pick<SummarySession, 'id' | 'overview' | 'tags' | 'timestamp' | 'summaries'>>;

/** A ChatSession from overrides; `summary`, when given, becomes its linked SummarySession. */
const chatSession = (
  { summary, ...overrides }: Partial<ChatSession> & { summary?: SummaryOverrides },
): ChatSession => {
  const chat = Object.assign(ChatSession.createEmptyChatSession(), overrides);
  if (summary) {
    chat.summarySession = Object.assign(SummarySession.createEmptySummarySession(chat), summary);
  }
  return chat;
};

/**
 * Four-message chat about where the summarizer is configured, with a two-item summary.
 * Used by:
 * - SummarySessionMaster
 * - SummarySessionMasterDetail
 * - createDefaultWorkspaceMock
 * - ChatSessionView
 * - SummaryInfoDetail
 * - SummaryItemMaster
 * - SummaryItemView
 */
export function createSummarizerChatMock(): ChatSession {
  return chatSession({
    id: 'cs1',
    label: 'Summarizer configuration',
    shortDescription: 'Configuring the summarizer',
    startMessageTime: new Date('2026-11-02T09:14:00'),
    lastMessageTime: new Date('2026-11-02T09:31:00'),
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
    summary: {
      id: '3f6c1a2e-8b4d-4e7a-9c1f-2d5e8a7b6c01',
      timestamp: new Date('2026-09-12T10:15:00Z'),
      overview: 'A new maintainer asks where the summarizer\'s settings live, then finds they '
        + 'are worker environment bindings that each request can override. The README is out '
        + 'of date and needs a fix.',
      tags: ['config', 'onboarding'],
      summaries: [
        new SummaryItem('s1', 1,
          'Asks where the summarizer\'s settings are configured.',
          'Hi all, I\'ve just been handed the summarizer service and I\'m trying to get it '
          + 'running locally. The README says to "configure the summarizer" but doesn\'t say '
          + 'where. Is there a config file I should be editing, or does it all come from '
          + 'environment variables? I\'d rather not guess and break something on day one.'),
        new SummaryItem('s2', 2,
          'Defaults are worker environment bindings, overridable per request.',
          'Following up on my own question: I found it. The defaults are set as environment '
          + 'bindings on the worker (model name, max length, temperature), and any of them '
          + 'can be overridden by passing an options object with the request. There is no '
          + 'separate config file, so the README is just out of date. I\'ll open a PR to fix it.'),
      ],
    },
  });
}

/**
 * Two-message chat on flexbox vs grid, with a one-item summary.
 * Used by:
 * - SummarySessionMaster
 * - SummarySessionMasterDetail
 * - createDefaultWorkspaceMock
 * - ChatSessionView
 */
export function createLayoutChatMock(): ChatSession {
  return chatSession({
    id: 'cs2',
    label: 'Layout questions',
    shortDescription: 'Flexbox or grid for a settings form',
    startMessageTime: new Date('2026-11-05T14:02:00'),
    lastMessageTime: new Date('2026-11-05T14:10:00'),
    chatItemList: [
      new ChatItem('cs2-m1', 'user',
        'Should the two-column settings form use flexbox or grid?',
        new Date('2026-11-05T14:02:00')),
      new ChatItem('cs2-m2', 'assistant',
        'Grid: the layout drives placement here, and it keeps the label column aligned.',
        new Date('2026-11-05T14:10:00')),
    ],
    summary: {
      id: '7a2d9e4b-1c3f-4b8a-a6d2-5e9f0c3b7d12',
      timestamp: new Date('2026-09-18T16:40:00Z'),
      overview: 'A short front-end question about building the settings page: flexbox when the '
        + 'content drives the layout, grid when the layout drives placement.',
      tags: ['css'],
      summaries: [
        new SummaryItem('s3', 1,
          'Use flexbox when content drives the layout, grid when the layout drives placement.',
          'Quick one for the front-end folks: for the new settings page, should I build the '
          + 'two-column form with flexbox or CSS grid? My instinct is flexbox because that\'s '
          + 'what the rest of the app uses, but a colleague said grid is the "right" tool for '
          + 'anything two-dimensional. The labels vary a lot in length, if that matters.'),
      ],
    },
  });
}

/**
 * Chat with no messages and an empty summary, for empty-state rendering.
 * Used by:
 * - SummarySessionMaster
 * - SummarySessionMasterDetail
 * - createDefaultWorkspaceMock
 * - ChatSessionView
 */
export function createEmptyChatMock(): ChatSession {
  return chatSession({
    id: 'cs-empty',
    label: 'Empty conversation',
    startMessageTime: new Date('2026-09-24T09:05:00Z'),
    lastMessageTime: new Date('2026-09-24T09:05:00Z'),
    summary: {
      id: 'c8e1f5a3-6d2b-4f9c-b7e4-0a1d6c8f2e23',
      timestamp: new Date('2026-09-24T09:05:00Z'),
    },
  });
}

/**
 * Five-message caching discussion, with a three-item summary including one very long message.
 * Used by:
 * - SummarySessionMaster
 * - SummarySessionMasterDetail
 * - createDefaultWorkspaceMock
 * - ChatSessionView
 */
export function createCachingChatMock(): ChatSession {
  return chatSession({
    id: 'cs3',
    label: 'Caching strategy',
    shortDescription: 'Caching strategy for repeat summaries',
    startMessageTime: new Date('2026-11-12T10:45:00'),
    lastMessageTime: new Date('2026-11-12T12:20:00'),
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
    summary: {
      id: '1b4f7c9d-2e6a-4d3b-8f5c-9e2a7b1d4f34',
      timestamp: new Date('2026-09-26T14:20:00Z'),
      overview: 'The team works out why repeat summary requests are slow and agrees to cache the '
        + 'preparation stage in a shared store, keyed on conversation ID plus revision. Cache '
        + 'warming and partial reuse wait until there is usage data.',
      tags: ['performance', 'caching'],
      summaries: [
        new SummaryItem('s4', 1,
          'Repeat requests are slow because no prepared context is reused.',
          'Has anyone else noticed that asking for a summary of the same conversation twice '
          + 'takes almost exactly as long the second time? I expected the second call to be '
          + 'near-instant. I timed it a few times and it\'s consistently around four seconds '
          + 'either way, so I don\'t think anything is being cached at all.'),
        new SummaryItem('s5', 2,
          'Cache the preparation stage, keyed on conversation id plus revision, in a shared store.',
          'The team spent most of the session working through how the summarizer should '
          + 'cache intermediate results, and the conversation ranged much further than the '
          + 'original question about response times. The starting complaint was that a '
          + 'second request for the same conversation took almost as long as the first, '
          + 'which suggested that nothing useful was being retained between calls. Tracing '
          + 'a single request showed that the expensive step was not the model call itself '
          + 'but the retrieval and normalisation that happened before it, because every '
          + 'message in the thread was being re-fetched, re-ordered and re-tokenised from '
          + 'scratch each time. That established the shape of the problem: the cache needed '
          + 'to sit in front of the preparation stage rather than in front of the model, '
          + 'which is where everyone had assumed it belonged. From there the discussion '
          + 'split into questions of key design and invalidation. Keying on the '
          + 'conversation identifier alone was rejected quickly, because an edited message '
          + 'would silently serve a stale summary, and the team agreed that a wrong summary '
          + 'presented confidently is considerably worse than a slow one. Keying on a hash '
          + 'of the full message set was correct but defeated the purpose, since computing '
          + 'the hash required the same retrieval the cache was meant to avoid. The '
          + 'compromise was to key on the conversation identifier together with a revision '
          + 'counter that the write path already maintained, so a reader can construct the '
          + 'key cheaply and any mutation moves the counter forward and invalidates the '
          + 'entry as a side effect. Nobody loved depending on the write path for '
          + 'correctness, but the alternatives all required reading the data to decide '
          + 'whether the data needed reading. Storage was less contentious. An in-process '
          + 'map was ruled out because the workers are stateless and scale horizontally, so '
          + 'hit rates would fall off as instances multiplied, and a shared store was '
          + 'preferred for that reason despite the added latency on every lookup. The team '
          + 'sized the entries, found them small enough that eviction pressure was unlikely '
          + 'to matter in the first year, and set a conservative time-to-live anyway on the '
          + 'grounds that an unexplained stale entry is much harder to debug than a cache '
          + 'miss. Metrics were agreed at the same time: hit rate, miss latency and '
          + 'invalidation count, all tagged by conversation size, because the team expected '
          + 'the behaviour of long threads to differ sharply from short ones and wanted the '
          + 'data to show it rather than argue about it later. Two items were explicitly '
          + 'deferred. Warming the cache ahead of a likely request was judged premature '
          + 'without usage data, and partial reuse, where an appended message would let the '
          + 'existing prepared context be extended rather than rebuilt, was acknowledged as '
          + 'the larger win but also as a substantially harder change that should wait until '
          + 'the simple version is measured in production. The session closed with agreement '
          + 'that the first implementation should be deliberately unclever, so the numbers '
          + 'it produces can be trusted as a baseline for whatever replaces it.'),
        new SummaryItem('s6', 3,
          'Cache warming and partial reuse are deferred until there is usage data.',
          'To close the loop on what we didn\'t do: we\'re not warming the cache ahead of '
          + 'requests yet, and we\'re not trying to extend a cached context when a new '
          + 'message is appended. Both are probably worth it eventually, but we want real '
          + 'hit-rate numbers from the simple version before we decide which one to tackle.'),
      ],
    },
  });
}

/**
 * Six scroll-test chats, each with six summary items.
 * Used by:
 * - SummarySessionMaster
 * - SummarySessionMasterDetail
 * - createScrollTestWorkspaceMock
 * - SummaryItemMaster
 */
export const createChatSessionScrollTestMocks = (): ChatSession[] =>
  Array.from({ length: 6 }, (_, listIndex) => createScrollTestChatMock(listIndex + 1));

/**
 * Scroll-test chat number `listNumber` (1–6): no messages, six summary items on rotating topics.
 * Used by:
 * - SummaryItemView
 * - createChatSessionScrollTestMocks
 */
export function createScrollTestChatMock(listNumber: number): ChatSession {
  
  const scrollSessionIds = [
    'e2a5c8f1-4b7d-4a9e-9c3b-6f1d8a2e5c41',
    '5d9b2e7a-8c1f-4e6d-a4b9-3c7e0f5a2d52',
    'a7c3f1e9-2d5b-4c8a-b1e6-8f4a9d3c7e63',
    '9f1e6b3d-7a4c-4d2f-8e5a-1b6c3f9d2a74',
    '4c8d2a6f-9e3b-4f1a-a7c5-2d8b6e4f1c85',
    'b6e9d4c2-3f8a-4a5b-9d1e-7c2f5a8b3e96',
  ];

  const scrollTestTopics: { summary: string; message: string }[] = [
    {
      summary: 'Asks why the summary repeats itself.',
      message: 'I keep seeing the same sentence come back two or three times in one summary, '
        + 'especially on longer threads. Is that a known issue, or is something wrong with how '
        + 'I\'m sending the messages in?',
    },
    {
      summary: 'Reports summaries cut off mid-sentence.',
      message: 'On threads with more than about forty messages the summary just stops halfway '
        + 'through a sentence. I suspect a length limit somewhere, but I can\'t find where it is set.',
    },
    {
      summary: 'Requests a bullet-point output option.',
      message: 'Our stand-up notes would be much easier to scan as bullet points than as a '
        + 'paragraph. Could the summarizer take a format option, or is prose the only output?',
    },
    {
      summary: 'Asks how to exclude bot messages.',
      message: 'Half of our channel is deploy notifications from the CI bot, and they end up '
        + 'dominating the summary. Is there a way to filter messages by author before summarizing?',
    },
    {
      summary: 'Notes timestamps shown in UTC, not local time.',
      message: 'Every time in the summary header is in UTC, which confuses people on the west '
        + 'coast team. It would help if it used the viewer\'s time zone, or at least labelled it.',
    },
    {
      summary: 'Proposes caching summaries per thread revision.',
      message: 'Opening the same thread twice re-runs the whole summary. If we keyed a cache on '
        + 'the thread id plus its latest revision, repeat views would be instant.',
    },
    {
      summary: 'Reports emoji rendered as question marks.',
      message: 'Any message with an emoji in it comes out with a row of question marks in the '
        + 'summary. It looks like an encoding problem between the fetch step and the model call.',
    },
    {
      summary: 'Asks whether summaries can be translated.',
      message: 'Our Lisbon office reads the summaries too. Could the summary be produced in the '
        + 'reader\'s language, or would we need to run a separate translation step afterwards?',
    },
  ];

  const listIndex = listNumber - 1;
  return chatSession({
    id: `scroll-cs${listNumber}`,
    label: `Scroll test list ${listNumber}`,
    startMessageTime: new Date('2026-09-30T11:00:00Z'),
    lastMessageTime: new Date('2026-09-30T11:00:00Z'),
    summary: {
      id: scrollSessionIds[listIndex],
      timestamp: new Date('2026-09-30T11:00:00Z'),
      overview: `Scroll test session ${listNumber}: six summaries on rotating support topics, `
        + 'used to check that the item list scrolls.',
      tags: ['scroll'],
      summaries: Array.from({ length: 6 }, (_, itemIndex) => {
        const itemNumber = itemIndex + 1;
        const topic = scrollTestTopics[(listIndex + itemIndex) % scrollTestTopics.length];
        return new SummaryItem(
          `scroll-l${listNumber}-s${itemNumber}`,
          itemNumber,
          `${listNumber}.${itemNumber} ${topic.summary}`,
          `${listNumber}.${itemNumber} ${topic.message}`
        );
      }),
    },
  });
}
