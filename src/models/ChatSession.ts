import { ChatItem } from "./ChatItem";
import type { SummarySession } from "./SummarySession";

export class ChatSession {
  constructor(
    public id: string,
    public label: string,
    public description: string,
    public startMessageTime: Date,
    public lastMessageTime: Date,
    public chatItemList: ChatItem[] = [],
    public summarySession: SummarySession | null = null,
  ) {}

  static createEmptyChatSession(): ChatSession {
    const now = new Date();
    return new ChatSession(crypto.randomUUID(), '', '', now, now);
  }
}
