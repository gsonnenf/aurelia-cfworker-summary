import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import { SummarySession } from '../../../models/SummarySession';
import { Workspace } from '../../../models/Workspace';

export function createMockWorkspace_ScrollTest(): Workspace {
  const id = 'scrolltest';
  const chatSessions = Array.from({ length: 20 }, (_, index) => index + 1).map((sessionNumber) =>
    sessionNumber <= 2
      ? createChatSession_ScrollTest(sessionNumber)
      : createEmptyChatSession_ScrollTest(sessionNumber));
  const label = 'Scroll Test Workspace';
  const description = '';
  return new Workspace(id, chatSessions, label, description);
}

function createEmptyChatSession_ScrollTest(sessionNumber: number): ChatSession {
  const id = crypto.randomUUID();
  const label = `label: Scroll Test Session ${sessionNumber} (no chat items)`;
  const description = '';
  const startMessageTime = new Date();
  const lastMessageTime = startMessageTime;
  const chatItemList: ChatItem[] = [];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addEmptySummarySession_ScrollTest(chatSession);
  return chatSession;
}

function addEmptySummarySession_ScrollTest(chatSession: ChatSession): void {
  const id = crypto.randomUUID();
  const summaryDescription = '';
  const tags: string[] = [];
  const timestamp = new Date();
  const summaries: SummaryItem[] = [];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}

function createChatSession_ScrollTest(sessionNumber: number): ChatSession {
  const id = crypto.randomUUID();
  const label = `label: Scroll Test Session ${sessionNumber}`;
  const description = `chat: Troubleshooting summary quality, formatting and performance. Session Number: ${sessionNumber}`;
  const startMessageTime = new Date();
  const lastMessageTime = startMessageTime;
  const chatItemList = [
    new ChatItem(crypto.randomUUID(), 'system',
      'You are a support assistant for a thread-summarization tool. Answer questions about '
        + 'summary quality, length limits and output formatting. Be concise and suggest concrete '
        + `settings or steps where possible. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'I keep seeing the same sentence come back two or three times in one summary, '
        + 'especially on longer threads. Is that a known issue, or is something wrong with how '
        + `I'm sending the messages in? Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Repeated sentences on long threads usually mean the thread was split into chunks that '
        + 'overlap, and each chunk summary restates the same point. Check whether your client sends '
        + `overlapping message windows, and try raising the chunk size so fewer chunks are merged. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'That was it, our client overlapped windows by ten messages. But now on threads over about '
        + 'forty messages the summary stops halfway through a sentence. Is that the chunk size '
        + `too, or a separate limit? Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'That is a separate limit: the maximum output length. A bigger chunk size produces a longer '
        + 'combined summary, which now hits the output cap and gets cut off. Raise the max output '
        + `tokens setting, or ask for a shorter summary so it fits. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'Raising the cap fixed the cut-off. Since we\'re asking for shorter output anyway, could the '
        + `summary come back as bullet points? Our stand-up notes would be much easier to scan. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Yes. Set the format option to "bullets" and the summary is returned as one bullet per key '
        + 'point. Bullets also tend to be shorter than prose, which keeps you well under the output '
        + `cap you just raised. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'The bullets look great. One problem left: half of our channel is deploy notifications from '
        + `the CI bot, and they end up as bullets too. Can we leave bot messages out? Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Yes. Add the bot\'s user id to the excluded authors list, and its messages are dropped '
        + 'before chunking. That also shrinks the input, so each chunk covers more of the real '
        + `discussion. Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'Excluding the bot worked. People on the west coast team are confused by the times in the '
        + `summary header, though, because they are all in UTC. Can that be changed? Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'The header uses UTC by default. Pass the reader\'s time zone in the request, for example '
        + '"America/Los_Angeles", and the times are converted. If you can\'t tell who is reading, '
        + `set the label option so the header at least says "UTC". Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'user',
      'We\'ll pass the time zone. Last question: opening the same thread twice re-runs the whole '
        + `summary, which is slow. Is there any caching we can turn on? Session Number: ${sessionNumber}`,
      new Date()),
    new ChatItem(crypto.randomUUID(), 'assistant',
      'Turn on the summary cache. It keys each summary on the thread id plus its latest revision, '
        + 'so repeat views are instant and a new message automatically triggers a fresh summary. '
        + `Changing settings like format or time zone also creates a new cache entry. Session Number: ${sessionNumber}`,
      new Date()),
  ];
  const chatSession = new ChatSession(id, label, description, startMessageTime, lastMessageTime, chatItemList);
  addSummarySession_ScrollTest(chatSession, sessionNumber);
  return chatSession;
}

function addSummarySession_ScrollTest(chatSession: ChatSession, sessionNumber: number): void {
  function textMidpoint(item: ChatItem): number { return Math.floor(item.content.length / 2);} //helper
  
  const id = crypto.randomUUID();
  const summaryDescription = `summary: Troubleshooting summary quality, formatting and performance. Session Number: ${sessionNumber}`;
  const tags: string[] = [];
  const timestamp = new Date();
  const chatItems = chatSession.chatItemList;

  const summaries = [
    new SummaryItem(
      crypto.randomUUID(), 1, 
      `Sets up a concise support assistant for the summarization tool. Session Number: ${sessionNumber}`,
      new SummaryProvenance([{ chatItemId: chatItems[0].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 2,
      `Repeated sentences traced to overlapping chunks; raise the chunk size. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[1].id }, 
        { chatItemId: chatItems[2].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 3,
      `Cut-off summaries hit the output cap; raise max output tokens. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[3].id },
        { chatItemId: chatItems[4].id, start: 0, end: textMidpoint(chatItems[4]) }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 4,
      `Bullet-point output enabled with the format option. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[5].id, start: 0, end: textMidpoint(chatItems[5]) },
        { chatItemId: chatItems[6].id, start: 0, end: textMidpoint(chatItems[6]) }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 5,
      `CI bot messages excluded through the excluded authors list. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[7].id },
        { chatItemId: chatItems[8].id, start: 0, end: textMidpoint(chatItems[8]) },
        { chatItemId: chatItems[8].id, start: textMidpoint(chatItems[8]), end: chatItems[8].content.length }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 6,
      `Header times converted by passing the reader's time zone. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[9].id },
        { chatItemId: chatItems[10].id }])
    ),
    new SummaryItem(
      crypto.randomUUID(), 7,
      `Repeat views made instant with the per-revision summary cache. Session Number: ${sessionNumber}`,
      new SummaryProvenance([
        { chatItemId: chatItems[11].id },
        { chatItemId: chatItems[12].id }])
    ),
  ];
  chatSession.summarySession = new SummarySession(chatSession, id, summaryDescription, timestamp, summaries, tags);
}



