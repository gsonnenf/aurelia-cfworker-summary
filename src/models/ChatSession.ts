import { ChatItem } from "./ChatItem";

export class ChatSession {
   constructor(
    public id: string,
    public startMessageTime: Date,
    public lastMessageTime: Date,
    public shortDescription: string,
    public longDescription: string,
    public chatItemList: ChatItem[] = [],
  ) {}
}