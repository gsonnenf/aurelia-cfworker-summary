import { CHAT_ITEM_ROLES, ChatItem } from '../../../models/ChatItem';

export class ChatSessionItem {
  chatItem: ChatItem | null = null;

  readonly roles = CHAT_ITEM_ROLES;

  /** The timestamp as a local YYYY-MM-DD HH:mm date and time. */
  get dateText(): string {
    const date = this.chatItem?.timestamp;
    if (!date) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  activate(item: ChatItem): void {
    this.chatItem = item;
  }
}
