import { ChatItem } from "./ChatItem";

export class ChatSession {
   constructor(
    public id: string,
    public startMessageTime: Date,
    public lastMessageTime: Date,
    public shortDescription: string,
    public chatItemList: ChatItem[] = [],
  ) {}

  static createEmptyChatSession(): ChatSession {
    const now = new Date();
    return new ChatSession(crypto.randomUUID(), now, now, '', []);
  }
}