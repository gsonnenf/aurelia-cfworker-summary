import { ChatSession } from "./ChatSession";
import { SummaryItem } from './SummaryItem';

export class SummarySession {
  constructor(
    public chatSession: ChatSession,
    public id: string,
    public summaryDescription: string,
    public timestamp: Date,
    public summaries: SummaryItem[] = [],
    public tags: string[] = [],
  ) {}

  static createEmptySummarySession(chatSession? : ChatSession): SummarySession {
    return new SummarySession(
      chatSession ?? ChatSession.createEmptyChatSession(),
      crypto.randomUUID(),
      '',
      new Date(),
    );
  }
}
