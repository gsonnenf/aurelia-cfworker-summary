import { bindable, BindingMode, resolve, watch } from 'aurelia';
import { ChatSession } from '../models/ChatSession';
import { DisplayType, IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../contracts/ui/IContextMenu';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class ChatSessionMaster {
  @bindable sessions: ChatSession[] = [];
  @bindable({ mode: BindingMode.twoWay }) selected: ChatSession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.sessions = (context.currentList as ChatSession[] | null) ?? [];
    this.selected = (context.currentItem as ChatSession | null | undefined) ?? null;
    this.selectFirstIfNone();
  }

  binding(): void {
    this.selectFirstIfNone();
  }

  private selectFirstIfNone(): void {
    if (!this.selected && this.sessions.length > 0) {
      this.selected = this.sessions[0];
    }
    if (this.context && this.context.currentItem !== this.selected) {
      this.context.currentItem = this.selected;
    }
  }

  @watch((view: ChatSessionMaster) => view.context?.currentList)
  contextListChanged(list: unknown[] | null | undefined): void {
    if (!this.context) return;
    const sessions = (list as ChatSession[] | null | undefined) ?? [];
    if (sessions !== this.sessions) this.sessions = sessions;
  }

  @watch((view: ChatSessionMaster) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const selected = (item as ChatSession | null | undefined) ?? null;
    if (selected !== this.selected) this.selected = selected;
  }

  selectedChanged(session: ChatSession | null): void {
    if (this.context && this.context.currentItem !== session) {
      this.context.currentItem = session;
    }
  }

  readonly masterAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Insert New Above', callback: () => this.addSession('above') },
    { displayName: 'Insert New Below', callback: () => this.addSession('below') },
  ];

  /** Right-click on a session row: selects that session, then opens the menu there. */
  openSessionMenu(session: ChatSession, event: MouseEvent) {
    this.selected = session;
    this.contextMenu.show({ items: this.masterAddMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  /**
   * Inserts a new, empty session above or below the selected one. With nothing
   * selected, "above" means the top and "below" the end. The new session
   * becomes the selection.
   */
  addSession(where: 'above' | 'below') {
    const sessions = this.sessions;
    const selectedIndex = this.selected ? sessions.indexOf(this.selected) : -1;
    let index: number;
    if (selectedIndex === -1) {
      index = where === 'above' ? 0 : sessions.length;
    } else {
      index = where === 'above' ? selectedIndex : selectedIndex + 1;
    }

    const session = ChatSession.createEmptyChatSession();
    session.label = '<insert label here>';
    session.shortDescription = '<insert description here>';
    sessions.splice(index, 0, session);
    this.selected = session;
  }

  onMasterKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (!this.selected) return;
    void this.deleteSelected();
  }

  select(session: ChatSession) {
    this.selected = session;
  }

  async deleteSelected() {
    const selected = this.selected;
    if (!selected) {
      this.messageDisplay.displayMessage("No chat session selected", DisplayType.Warning);
      return;
    }
    const sessions = this.sessions;
    const index = sessions.indexOf(selected);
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
    sessions.splice(index, 1);
    this.selected = sessions[index] ?? sessions[index - 1] ?? null;
    this.messageDisplay.displayMessage("Chat session deleted", DisplayType.Success);
  }
}
