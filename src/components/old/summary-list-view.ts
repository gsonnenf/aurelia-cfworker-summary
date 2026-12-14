import { bindable, resolve } from 'aurelia';
import { SummarySession } from '../../models/SummarySession';
import { SummaryItem } from '../../models/SummaryItem';
import { DisplayType, IUiMessageDisplay } from '../../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../../contracts/ui/IContextMenu';


export class SummaryListView {
  @bindable lists: SummarySession[] = [];
  @bindable selected: SummarySession | null = null;

  /**
   * The selected summaries of the selected list, in click order. Multi-select
   * is additive on ctrl-click (cmd on macOS); a plain click replaces it.
   *
   * Always reassigned rather than mutated, so the bindable notifies and the
   * template's `includes` re-evaluates without relying on array observation.
   */
  @bindable selectedItems: SummaryItem[] = [];

  /** The most recently clicked selected summary, shown in the history pane. */
  get activeItem(): SummaryItem | null {
    return this.selectedItems[this.selectedItems.length - 1] ?? null;
  }

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  readonly masterAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Add Above', callback: () => this.addList('above') },
    { displayName: 'Add Below', callback: () => this.addList('below') },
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
    const selectedIndex = this.selected ? this.lists.indexOf(this.selected) : -1;
    let index: number;
    if (selectedIndex === -1) {
      index = where === 'above' ? 0 : this.lists.length;
    } else {
      index = where === 'above' ? selectedIndex : selectedIndex + 1;
    }

    const list = SummarySession.createEmptySummarySession();
    list.label = '<Insert Label Here>';
    this.lists.splice(index, 0, list);
    this.selected = list;
  }

  readonly detailAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Add Above', callback: () => this.addItem('above') },
    { displayName: 'Add Below', callback: () => this.addItem('below') },
  ];

  /**
   * Right-click on a summary item: selects it unless it is already part of the
   * selection (so a multi-selection survives), then opens the item menu there.
   */
  openItemMenu(item: SummaryItem, event: MouseEvent) {
    if (!this.selectedItems.includes(item)) {
      this.selectedItems = [item];
    }
    this.contextMenu.show({ items: this.detailAddMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  /**
   * Inserts an empty summary item next to the selection: above the topmost
   * selected item or below the bottommost. With nothing selected, "above"
   * means the top of the list and "below" the end. The new item becomes the
   * selection, and `order` is renumbered to match array position.
   */
  addItem(where: 'above' | 'below') {
    if (!this.selected) {
      this.messageDisplay.displayMessage("No list selected", DisplayType.Warning);
      return;
    }
    const summaries = this.selected.summaries;
    const selectedIndices = this.selectedItems
      .map(item => summaries.indexOf(item))
      .filter(index => index !== -1);

    let index: number;
    if (selectedIndices.length === 0) {
      index = where === 'above' ? 0 : summaries.length;
    } else {
      index = where === 'above' ? Math.min(...selectedIndices) : Math.max(...selectedIndices) + 1;
    }

    const item = new SummaryItem(crypto.randomUUID(), index, '<Insert Message Here>', '<Insert Summary Here>');
    summaries.splice(index, 0, item);
    summaries.forEach((summary, position) => summary.order = position);
    this.selectedItems = [item];
  }

  moveItem(item: SummaryItem, offset: -1 | 1) {
    if (!this.selected) return;
    const summaries = this.selected.summaries;
    const index = summaries.indexOf(item);
    const target = index + offset;
    if (index === -1 || target < 0 || target >= summaries.length) return;
    summaries.splice(index, 1);
    summaries.splice(target, 0, item);
    summaries.forEach((summary, position) => summary.order = position);
    this.selectedItems = [item];
  }

  onMasterKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (!this.selected) return;
    void this.deleteSelected();
  }

  onDetailKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (this.selectedItems.length === 0) return;
    void this.deleteSelectedItems();
  }

  binding() {
    if (!this.selected && this.lists.length > 0) {
      this.selected = this.lists[0];
    }
  }

  select(list: SummarySession) {
    this.selected = list;
  }

  /** Switching lists drops the item selection; the items are gone from view. */
  selectedChanged() {
    this.selectedItems = [];
  }

  selectItem(item: SummaryItem, event?: MouseEvent) {
    // metaKey as well as ctrlKey: cmd is the additive modifier on macOS.
    const additive = event?.ctrlKey === true || event?.metaKey === true;
    if (!additive) {
      this.selectedItems = [item];
      return;
    }
    this.selectedItems = this.selectedItems.includes(item)
      ? this.selectedItems.filter(selectedItem => selectedItem !== item)
      : [...this.selectedItems, item];
  }

  async deleteSelected() {
    if (!this.selected) {
       this.messageDisplay.displayMessage("No list selected", DisplayType.Warning )
      return;
    }
    const index = this.lists.indexOf(this.selected);
    if (index === -1){
       this.messageDisplay.displayMessage("List not found", DisplayType.Warning );
      return;
    }
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: `Delete "${this.selected.label}"?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    this.lists.splice(index, 1);
    this.selected = this.lists[index] ?? this.lists[index - 1] ?? null;
    this.messageDisplay.displayMessage("List deleted", DisplayType.Success );
  }

  async deleteSelectedItems() {
    if (!this.selected) {
      this.messageDisplay.displayMessage("No list selected", DisplayType.Warning );
      return;
    }
    if (this.selectedItems.length === 0) {
      this.messageDisplay.displayMessage("No summaries selected", DisplayType.Warning );
      return;
    }
    // Captured before the await: the confirmation yields, so neither
    // `this.selected` nor `this.selectedItems` is guaranteed to still describe
    // the list these items came from.
    const summaries = this.selected.summaries;
    const items = this.selectedItems;
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: items.length === 1
          ? 'Delete this summary item?'
          : `Delete ${items.length} summary items?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    // Bottom-up: removing an index shifts every later one down, so the
    // indices still pending are all below the one being spliced out. Splicing
    // one entry at a time keeps the mutations scoped to the deleted items,
    // where replacing the whole array would report every survivor as changed.
    const indices = items
      .map(item => summaries.indexOf(item))
      .filter(index => index !== -1)
      .sort((a, b) => b - a);
    for (const index of indices) {
      summaries.splice(index, 1);
    }
    this.selectedItems = [];
    this.messageDisplay.displayMessage(
      indices.length === 1 ? "Item deleted" : `${indices.length} items deleted`,
      DisplayType.Success
    );
  }
}
