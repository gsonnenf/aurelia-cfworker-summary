import { bindable, BindingMode, resolve, watch } from 'aurelia';
import { ChatSession } from '../../models/ChatSession';
import { DisplayType, IUiMessageDisplay } from '../../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../../contracts/ui/IContextMenu';
import type { MasterDetailContext } from '../lib/master-detail-view/master-detail-view';

export class ChatSessionMaster {
  @bindable chatSessions: ChatSession[] = [];
  @bindable({ mode: BindingMode.twoWay }) selected: ChatSession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.chatSessions = (context.currentList as ChatSession[] | null) ?? [];
    this.selected = (context.currentItem as ChatSession | null | undefined) ?? null;
    this.selectFirstIfNone();
  }

  binding(): void {
    this.selectFirstIfNone();
  }

  private selectFirstIfNone(): void {
    if (!this.selected && this.chatSessions.length > 0) {
      this.selected = this.chatSessions[0];
    }
    if (this.context && this.context.currentItem !== this.selected) {
      this.context.currentItem = this.selected;
    }
  }

  @watch((view: ChatSessionMaster) => view.context?.currentList)
  contextListChanged(list: unknown[] | null | undefined): void {
    if (!this.context) return;
    const chatSessions = (list as ChatSession[] | null | undefined) ?? [];
    if (chatSessions !== this.chatSessions) this.chatSessions = chatSessions;
  }

  /** A new list drops a selection that is not in it, then selects its first chat session. */
  chatSessionsChanged(): void {
    if (this.selected && !this.chatSessions.includes(this.selected)) {
      this.selected = null;
    }
    this.selectFirstIfNone();
  }

  @watch((view: ChatSessionMaster) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const selected = (item as ChatSession | null | undefined) ?? null;
    if (selected !== this.selected) this.selected = selected;
  }

  selectedChanged(chatSession: ChatSession | null): void {
    if (this.context && this.context.currentItem !== chatSession) {
      this.context.currentItem = chatSession;
    }
  }

  readonly masterAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Insert New Above', callback: () => this.addSession('above') },
    { displayName: 'Insert New Below', callback: () => this.addSession('below') },
  ];

  /** Right-click on a chat session row: selects that chat session, then opens the menu there. */
  openSessionMenu(chatSession: ChatSession, event: MouseEvent) {
    this.selected = chatSession;
    this.contextMenu.show({ items: this.masterAddMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  /**
   * Inserts a new, empty chat session above or below the selected one. With
   * nothing selected, "above" means the top and "below" the end. The new
   * chat session becomes the selection.
   */
  addSession(where: 'above' | 'below') {
    const chatSessions = this.chatSessions;
    const selectedIndex = this.selected ? chatSessions.indexOf(this.selected) : -1;
    let index: number;
    if (selectedIndex === -1) {
      index = where === 'above' ? 0 : chatSessions.length;
    } else {
      index = where === 'above' ? selectedIndex : selectedIndex + 1;
    }

    const chatSession = ChatSession.createEmptyChatSession();
    chatSession.label = '<insert label here>';
    chatSession.description = '<insert description here>';
    chatSessions.splice(index, 0, chatSession);
    this.selected = chatSession;
  }

  onMasterKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (!this.selected) return;
    void this.deleteSelected();
  }

  select(chatSession: ChatSession) {
    this.selected = chatSession;
  }

  async deleteSelected() {
    const selected = this.selected;
    if (!selected) {
      this.messageDisplay.displayMessage("No chat session selected", DisplayType.Warning);
      return;
    }
    const chatSessions = this.chatSessions;
    const index = chatSessions.indexOf(selected);
    if (index === -1) {
      this.messageDisplay.displayMessage("Chat session not found", DisplayType.Warning);
      return;
    }
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: selected.summarySession
          ? `Delete "${selected.label}" and its summary?`
          : `Delete "${selected.label}"?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    chatSessions.splice(index, 1);
    this.selected = chatSessions[index] ?? chatSessions[index - 1] ?? null;
    this.messageDisplay.displayMessage("Chat session deleted", DisplayType.Success);
  }
}
