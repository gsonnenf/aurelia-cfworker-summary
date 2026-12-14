import { ChatSession } from "./ChatSession";
import { SummaryItem } from './SummaryItem';

export class SummarySession {
  constructor(
    public ChatSession: ChatSession,
    public summaries: SummaryItem[] = [],
    public id: string,
    public overview: string,
    public tags: string[] = [],
    public timestamp: Date,


  ) {}

  static createEmptySummarySession(chatSession? : ChatSession): SummarySession {
    return new SummarySession(
      chatSession ?? ChatSession.createEmptyChatSession(),
      [],
      crypto.randomUUID(),
      '',
      [],
      new Date(),
    );
  }
}
