export const CHAT_ITEM_ROLES = ['user', 'assistant', 'system', 'agent'] as const;

export type ChatItemRole = typeof CHAT_ITEM_ROLES[number];

export class ChatItem {
  constructor(
    public id: string,
    public role: ChatItemRole,
    public content: string,
    public timestamp: Date = new Date(),
  ) {}
}