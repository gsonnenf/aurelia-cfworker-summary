import { SummaryItem } from '../models/SummaryItem';
import { SummarySession } from '../models/SummarySession';

const summaryList = (overrides: Partial<SummarySession>): SummarySession =>
  Object.assign(SummarySession.createEmptySummarySession(), overrides);

export const createSummaryListMocks = (): SummarySession[] => [
  summaryList({
    id: 'l1',
    timestamp: new Date('2026-09-12T10:15:00Z'),
    label: 'Summarizer configuration',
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
  }),
  summaryList({
    id: 'l2',
    timestamp: new Date('2026-09-18T16:40:00Z'),
    label: 'Layout questions',
    tags: ['css'],
    summaries: [
      new SummaryItem('s3', 1,
        'Use flexbox when content drives the layout, grid when the layout drives placement.',
        'Quick one for the front-end folks: for the new settings page, should I build the '
        + 'two-column form with flexbox or CSS grid? My instinct is flexbox because that\'s '
        + 'what the rest of the app uses, but a colleague said grid is the "right" tool for '
        + 'anything two-dimensional. The labels vary a lot in length, if that matters.'),
    ],
  }),
  summaryList({
    id: 'l3',
    timestamp: new Date('2026-09-24T09:05:00Z'),
    label: 'Empty conversation',
  }),
  summaryList({
    id: 'l4',
    timestamp: new Date('2026-09-26T14:20:00Z'),
    label: 'Caching strategy',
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
  }),
];

export const createSummaryListScrollTestMocks = (): SummarySession[] => Array.from({ length: 6 }, (_, listIndex) => {
  const listNumber = listIndex + 1;
  return summaryList({
    id: `scroll-l${listNumber}`,
    timestamp: new Date('2026-09-30T11:00:00Z'),
    label: `Scroll test list ${listNumber}`,
    tags: ['scroll'],
    summaries: Array.from({ length: 6 }, (_, itemIndex) => {
      const itemNumber = itemIndex + 1;
      return new SummaryItem(
        `scroll-l${listNumber}-s${itemNumber}`,
        itemNumber,
        `${listNumber}.${itemNumber} Asks why the summary repeats itself.`,
        `${listNumber}.${itemNumber} I keep seeing the same sentence come back two or three `
        + 'times in one summary, especially on longer threads. Is that a known issue, or '
        + 'is something wrong with how I\'m sending the messages in? This message is '
        + 'repeated to pad the list for scroll testing.'
      );
    }),
  });
});

export const createSummaryListReorderMocks = (): SummarySession[] => [
  summaryList({
    id: 'reorder-l1',
    timestamp: new Date('2026-11-24T12:00:00Z'),
    label: 'Reorder test',
    tags: ['reorder'],
    summaries: [
      new SummaryItem('reorder-s1', 0, 'THIS IS THE FIRST ELEMENT', 'This is the message behind the first element.'),
      new SummaryItem('reorder-s2', 1, 'ELEMENT 2', 'This is the message behind element 2.'),
      new SummaryItem('reorder-s3', 2, 'ELEMENT 3', 'This is the message behind element 3.'),
      new SummaryItem('reorder-s4', 3, 'THIS IS THE LAST ELEMENT', 'This is the message behind the last element.'),
    ],
  }),
];
