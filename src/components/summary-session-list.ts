import { bindable, BindingMode, resolve, watch } from 'aurelia';
import { SummarySession } from '../models/SummarySession';
import { DisplayType, IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../contracts/ui/IContextMenu';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class SummarySessionList {
  @bindable lists: SummarySession[] = [];
  @bindable({ mode: BindingMode.twoWay }) selected: SummarySession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.lists = (context.currentList as SummarySession[] | null) ?? [];
    this.selected = (context.currentItem as SummarySession | null | undefined) ?? null;
    this.selectFirstIfNone();
  }

  binding(): void {
    this.selectFirstIfNone();
  }

  private selectFirstIfNone(): void {
    if (!this.selected && this.lists.length > 0) {
      this.selected = this.lists[0];
    }
  }

  @watch((view: SummarySessionList) => view.context?.currentList)
  contextListChanged(list: unknown[] | null | undefined): void {
    if (!this.context) return;
    const lists = (list as SummarySession[] | null | undefined) ?? [];
    if (lists !== this.lists) this.lists = lists;
  }

  @watch((view: SummarySessionList) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const selected = (item as SummarySession | null | undefined) ?? null;
    if (selected !== this.selected) this.selected = selected;
  }

  selectedChanged(list: SummarySession | null): void {
    if (this.context && this.context.currentItem !== list) {
      this.context.currentItem = list;
    }
  }

  readonly masterAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Insert New Above', callback: () => this.addList('above') },
    { displayName: 'Inster New Below', callback: () => this.addList('below') },
  ];

  /** Right-click on a list row: selects that list, then opens the list menu there. */
  openListMenu(list: SummarySession, event: MouseEvent) {
    this.selected = list;
    this.contextMenu.show({ items: this.masterAddMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  /**
   * Inserts a new, empty list above or below the selected one. With nothing
   * selected, "above" means the top and "below" the end. The new list becomes
   * the selection.
   */
  addList(where: 'above' | 'below') {
    const lists = this.lists;
    const selectedIndex = this.selected ? lists.indexOf(this.selected) : -1;
    let index: number;
    if (selectedIndex === -1) {
      index = where === 'above' ? 0 : lists.length;
    } else {
      index = where === 'above' ? selectedIndex : selectedIndex + 1;
    }

    const list = SummarySession.createEmptySummarySession();
    list.label = '<insert label here>';
    lists.splice(index, 0, list);
    this.selected = list;
  }

  onMasterKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (!this.selected) return;
    void this.deleteSelected();
  }

  select(list: SummarySession) {
    this.selected = list;
  }

  async deleteSelected() {
    const selected = this.selected;
    if (!selected) {
      this.messageDisplay.displayMessage("No list selected", DisplayType.Warning);
      return;
    }
    const lists = this.lists;
    const index = lists.indexOf(selected);
    if (index === -1) {
      this.messageDisplay.displayMessage("List not found", DisplayType.Warning);
      return;
    }
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: `Delete "${selected.label}"?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    lists.splice(index, 1);
    this.selected = lists[index] ?? lists[index - 1] ?? null;
    this.messageDisplay.displayMessage("List deleted", DisplayType.Success);
  }
}
