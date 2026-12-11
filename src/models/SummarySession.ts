import { ChatSession } from "./ChatSession";
import { SummaryItem } from './SummaryItem';

export class SummarySession {
  constructor(
    public id: string,
    public timestamp: Date,
    public label: string,
    public overview: string,
    public tags: string[] = [],
    public summaries: SummaryItem[] = [],
    public ChatSession: ChatSession,
  ) {}

  static createEmptySummarySession(): SummarySession {
    return new SummarySession(
      crypto.randomUUID(),
      new Date(),
      '',
      '',
      [],
      [],
      ChatSession.createEmptyChatSession(),
    );
  }
}
