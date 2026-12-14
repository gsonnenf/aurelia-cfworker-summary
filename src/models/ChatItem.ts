export type ChatItemRole = 'user' | 'assistant' | 'system' | 'agent';

export class ChatItem {
  constructor(
    public id: string,
    public role: ChatItemRole,
    public content: string,
    public timestamp: Date = new Date(),
  ) {}
}