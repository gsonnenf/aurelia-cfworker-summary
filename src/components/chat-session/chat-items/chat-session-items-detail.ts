import { bindable, BindingMode } from 'aurelia';
import { ChatItem } from '../../../models/ChatItem';
import { ChatSession } from '../../../models/ChatSession';
import { ChatSessionItem } from './chat-session-item';
import type { MasterDetailContext } from '../../lib/master-detail-view/master-detail-view';

/** The selected chat session's chat items, as a sortable list. */
export class ChatSessionItemsDetail {
  /** Standalone only. A pane shows the context's current chat session instead. */
  @bindable chatSession: ChatSession | null = null;

  @bindable({ mode: BindingMode.twoWay }) selectedItems: ChatItem[] = [];
  @bindable({ mode: BindingMode.twoWay }) selectedItem: ChatItem | null = null;

  /** Set only when composed as a master-detail-view pane. Its currentItem is the chat session, never a chat item. */
  context: MasterDetailContext | null = null;

  readonly itemComponent = ChatSessionItem;

  get currentChatSession(): ChatSession | null {
    if (this.context) return (this.context.currentItem as ChatSession | null | undefined) ?? null;
    return this.chatSession;
  }

  get items(): ChatItem[] | null {
    return this.currentChatSession?.chatItemList ?? null;
  }

  readonly createItem = (): ChatItem => new ChatItem(crypto.randomUUID(), 'user', '');

  activate(context: MasterDetailContext): void {
    this.context = context;
  }
}
