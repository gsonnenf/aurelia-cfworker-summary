import { bindable, BindingMode, resolve, watch } from 'aurelia';
import { SummarySession } from '../models/SummarySession';
import { SummaryItem } from '../models/SummaryItem';
import { DisplayType, IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../contracts/ui/IContextMenu';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class SummaryItemMaster {
  /** Standalone only: the summary session whose summary items are shown. A pane shows the context's currentList instead. */
  @bindable summarySession: SummarySession | null = null;

  /**
   * The selected summary items, in click order. Multi-select is
   * additive on ctrl-click (cmd on macOS); a plain click replaces it.
   *
   * Always reassigned rather than mutated, so the bindable notifies and the
   * template's `includes` re-evaluates without relying on array observation.
   */
  @bindable({ mode: BindingMode.twoWay }) selectedItems: SummaryItem[] = [];

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** The most recently clicked selected summary. As a pane, this is what the detail sees. */
  get activeItem(): SummaryItem | null {
    return this.selectedItems[this.selectedItems.length - 1] ?? null;
  }

  /** The summary items shown: the context's currentList as a pane, otherwise the bound summary session's summaries. */
  get items(): SummaryItem[] | null {
    if (this.context) return (this.context.currentList as SummaryItem[] | null) ?? null;
    return this.summarySession?.summaries ?? null;
  }

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.selectFromContext(context.currentItem);
  }

  /** Switching summary sessions drops the item selection; the items are gone from view. */
  summarySessionChanged(): void {
    this.selectedItems = [];
  }

  @watch((view: SummaryItemMaster) => view.context?.currentList)
  contextListChanged(): void {
    if (!this.context) return;
    this.selectedItems = [];
  }

  @watch((view: SummaryItemMaster) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context || item === this.activeItem) return;
    this.selectFromContext(item);
  }

  selectedItemsChanged(): void {
    if (this.context && this.context.currentItem !== this.activeItem) {
      this.context.currentItem = this.activeItem;
    }
  }

  private selectFromContext(item: unknown): void {
    const summary = item as SummaryItem | null | undefined;
    this.selectedItems = summary && this.items?.includes(summary) ? [summary] : [];
  }

  readonly detailAddMenuItems: ContextMenuItem[] = [
    { displayName: 'Insert New Above', callback: () => this.addItem('above') },
    { displayName: 'Insert New Below', callback: () => this.addItem('below') },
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
    const summaries = this.items;
    if (!summaries) {
      this.messageDisplay.displayMessage("No summary session selected", DisplayType.Warning);
      return;
    }
    const selectedIndices = this.selectedItems
      .map(item => summaries.indexOf(item))
      .filter(index => index !== -1);

    let index: number;
    if (selectedIndices.length === 0) {
      index = where === 'above' ? 0 : summaries.length;
    } else {
      index = where === 'above' ? Math.min(...selectedIndices) : Math.max(...selectedIndices) + 1;
    }

    const item = new SummaryItem(crypto.randomUUID(), index, '<Insert Summary Here>');
    summaries.splice(index, 0, item);
    summaries.forEach((summary, position) => summary.order = position);
    this.selectedItems = [item];
  }

  moveItem(item: SummaryItem, offset: -1 | 1) {
    const summaries = this.items;
    if (!summaries) return;
    const index = summaries.indexOf(item);
    const target = index + offset;
    if (index === -1 || target < 0 || target >= summaries.length) return;
    summaries.splice(index, 1);
    summaries.splice(target, 0, item);
    summaries.forEach((summary, position) => summary.order = position);
    this.selectedItems = [item];
  }

  onDetailKeydown(event: KeyboardEvent) {
    if (event.key !== 'Delete') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, [contenteditable]')) return;
    if (this.selectedItems.length === 0) return;
    void this.deleteSelectedItems();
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

  async deleteSelectedItems() {
    // Captured before the await: the confirmation yields, so neither
    // `this.items` nor `this.selectedItems` is guaranteed to still describe
    // the list these items came from.
    const summaries = this.items;
    if (!summaries) {
      this.messageDisplay.displayMessage("No summary session selected", DisplayType.Warning);
      return;
    }
    if (this.selectedItems.length === 0) {
      this.messageDisplay.displayMessage("No summaries selected", DisplayType.Warning);
      return;
    }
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
    // indices still pending are all below the one being spliced out.
    const indices = items
      .map(item => summaries.indexOf(item))
      .filter(index => index !== -1)
      .sort((a, b) => b - a);
    for (const index of indices) {
      summaries.splice(index, 1);
    }
    summaries.forEach((summary, position) => summary.order = position);
    this.selectedItems = [];
    this.messageDisplay.displayMessage(
      indices.length === 1 ? "Item deleted" : `${indices.length} items deleted`,
      DisplayType.Success
    );
  }
}
