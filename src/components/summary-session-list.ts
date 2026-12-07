import { resolve } from 'aurelia';
import { SummaryList } from '../models/SummaryList';
import { ChatSession } from '../models/ChatSession';
import { DisplayType, IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../contracts/ui/IContextMenu';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class SummarySessionList {
  context!: MasterDetailContext;

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  readonly addMenuItems: ContextMenuItem[] = [
    { displayName: 'Add Above', callback: () => this.addList('above') },
    { displayName: 'Add Below', callback: () => this.addList('below') },
  ];

  get lists(): SummaryList[] {
    return (this.context?.currentList ?? []) as SummaryList[];
  }

  get selected(): SummaryList | null {
    return (this.context?.currentItem as SummaryList | undefined) ?? null;
  }

  set selected(list: SummaryList | null) {
    this.context.currentItem = list;
  }

  activate(context: MasterDetailContext) {
    this.context = context;
    if (!this.selected && this.lists.length > 0) {
      this.selected = this.lists[0];
    }
  }

  select(list: SummaryList) {
    this.selected = list;
  }

  openListMenu(list: SummaryList, event: MouseEvent) {
    this.selected = list;
    this.contextMenu.show({ items: this.addMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  addList(where: 'above' | 'below') {
    if (!this.context.currentList) {
      this.context.currentList = [];
    }
    const lists = this.lists;
    const selectedIndex = this.selected ? lists.indexOf(this.selected) : -1;
    let index: number;
    if (selectedIndex === -1) {
      index = where === 'above' ? 0 : lists.length;
    } else {
      index = where === 'above' ? selectedIndex : selectedIndex + 1;
    }

    const now = new Date();
    const session = new ChatSession(crypto.randomUUID(), now, now, '', '');
    const list = new SummaryList(crypto.randomUUID(), now, '<Insert Label Here>', [], [], session);
    lists.splice(index, 0, list);
    this.selected = list;
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (!this.selected) return;
    void this.deleteSelected();
  }

  async deleteSelected() {
    const list = this.selected;
    if (!list) {
      this.messageDisplay.displayMessage('No list selected', DisplayType.Warning);
      return;
    }
    const lists = this.lists;
    if (lists.indexOf(list) === -1) {
      this.messageDisplay.displayMessage('List not found', DisplayType.Warning);
      return;
    }
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: `Delete "${list.label}"?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    const index = lists.indexOf(list);
    if (index === -1) return;
    lists.splice(index, 1);
    this.selected = lists[index] ?? lists[index - 1] ?? null;
    this.messageDisplay.displayMessage('List deleted', DisplayType.Success);
  }
}
