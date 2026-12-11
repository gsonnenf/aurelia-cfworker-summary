export type ChatItemRole = 'user' | 'assistant' | 'system' | 'agent';

export class ChatItem {
   constructor(
    public id: string,
    public timestamp: Date,
    public role: ChatItemRole,
    public content: string,
  ) {}

}