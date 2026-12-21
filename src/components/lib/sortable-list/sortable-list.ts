import { bindable, BindingMode, queueTask, resolve, watch } from 'aurelia';
import { DisplayType, IUiMessageDisplay } from '../../../contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../../../contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../../../contracts/ui/IContextMenu';
import type { MasterDetailContext } from '../master-detail-view/master-detail-view';

/** Fraction of the visible list, on the side a row is moving toward, where a move is scroll-anchored. */
const ANCHOR_ZONE = 0.65;

/** Lets a bare attribute (`<sortable-list disable-sort>`) count as true. */
const asBoolean = (value: unknown): boolean => value === '' || value === true || value === 'true';

export class SortableList {
  /** Standalone only. A pane shows the context's currentList instead. */
  @bindable items: unknown[] | null = null;

  @bindable itemComponent: unknown;
  @bindable({ mode: BindingMode.twoWay }) selectedItems: unknown[] = []; // Multi-select is ctrl-click, reassigned rather than mutated, so the bindable notifies.
  @bindable({ mode: BindingMode.twoWay }) selectedItem: unknown = null; //Most recent selected item.

  @bindable createItem?: (index: number) => unknown;
  @bindable onReorder?: (items: unknown[]) => void;
  @bindable onDelete?: (removed: unknown[]) => void;

  @bindable emptyText = 'This list is empty.';
  @bindable noListText = 'No list selected.';

  @bindable({ set: asBoolean }) disableSort = false;
  /** Hides the move-up/down pane only; the arrow keys still reorder. */
  @bindable({ set: asBoolean }) hideSort = false;
  @bindable({ set: asBoolean }) disableAdd = false;
  @bindable({ set: asBoolean }) disableDelete = false;
  /** Hides the add/delete bar only; right-click add and the Delete key still work. */
  @bindable({ set: asBoolean }) hideCrudUi = false;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** The scrolling list element, set by `ref` in the template. */
  listEl?: HTMLElement;

  get activeItem(): unknown {
    return this.selectedItems[this.selectedItems.length - 1] ?? null;
  }

  /** The items shown: the context's currentList as a pane, otherwise the bound items. */
  get list(): unknown[] | null {
    if (this.context) return this.context.currentList ?? null;
    return this.items ?? null;
  }

  private readonly messageDisplay = resolve(IUiMessageDisplay);
  private readonly contextMenu = resolve(IUiContextMenu);

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.selectOnly(context.currentItem);
  }

  /** Switching lists drops the selection; the items are gone from view. */
  itemsChanged(): void {
    this.selectedItems = [];
  }

  @watch((view: SortableList) => view.context?.currentList)
  contextListChanged(): void {
    if (!this.context) return;
    this.selectedItems = [];
  }

  @watch((view: SortableList) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context || item === this.activeItem) return;
    this.selectOnly(item);
  }

  selectedItemsChanged(): void {
    const active = this.activeItem;
    if (this.selectedItem !== active) {
      this.selectedItem = active;
    }
    if (this.context && this.context.currentItem !== active) {
      this.context.currentItem = active;
    }
  }

  selectedItemChanged(item: unknown): void {
    if (item === this.activeItem) return;
    this.selectOnly(item);
  }

  private selectOnly(item: unknown): void {
    this.selectedItems = item !== null && item !== undefined && this.list?.includes(item) ? [item] : [];
  }

  readonly addMenuItems: ContextMenuItem[] = [
    { displayName: 'Insert New Above', callback: () => this.addItem('above') },
    { displayName: 'Insert New Below', callback: () => this.addItem('below') },
  ];

  /**
   * Right-click on an item: selects it unless it is already part of the
   * selection (so a multi-selection survives), then opens the item menu there.
   */
  openItemMenu(item: unknown, event: MouseEvent) {
    if (!this.selectedItems.includes(item)) {
      this.selectedItems = [item];
    }
    if (!this.createItem || this.disableAdd) return;
    this.contextMenu.show({ items: this.addMenuItems, x: event.clientX, y: event.clientY }, this);
  }

  /**
   * Inserts a new item next to the selection: above the topmost selected item
   * or below the bottommost. With nothing selected, "above" means the top of
   * the list and "below" the end. The new item becomes the selection.
   */
  addItem(where: 'above' | 'below') {
    if (this.disableAdd) return;
    const items = this.list;
    if (!items) {
      this.messageDisplay.displayMessage('No list selected', DisplayType.Warning);
      return;
    }
    if (!this.createItem) return;
    const selectedIndices = this.selectedItems
      .map(item => items.indexOf(item))
      .filter(index => index !== -1);

    let index: number;
    if (selectedIndices.length === 0) {
      index = where === 'above' ? 0 : items.length;
    } else {
      index = where === 'above' ? Math.min(...selectedIndices) : Math.max(...selectedIndices) + 1;
    }

    const item = this.createItem(index);
    items.splice(index, 0, item);
    this.onReorder?.(items);
    this.selectedItems = [item];
  }

  moveItem(item: unknown, offset: -1 | 1) {
    if (this.disableSort) return;
    const items = this.list;
    if (!items) return;
    const index = items.indexOf(item);
    const target = index + offset;
    if (index === -1 || target < 0 || target >= items.length) return;

    const topsBefore = this.measureRows(items);

    items.splice(index, 1);
    items.splice(target, 0, item);
    this.onReorder?.(items);
    this.selectedItems = [item];

    queueTask(() => {
      this.anchorScroll(item, topsBefore, offset);
      this.playFlip(items, topsBefore);
    });
  }

  /**
   * The row element currently showing an item. Looked up by position because
   * the repeat recreates the moved item's row rather than moving it.
   */
  private rowFor(item: unknown, items: unknown[]): HTMLElement | undefined {
    const rows = this.listEl?.querySelectorAll<HTMLElement>(':scope > sortable-list-row');
    return rows?.[items.indexOf(item)];
  }

  /** Records where each item's row sits on screen. */
  private measureRows(items: unknown[]): Map<unknown, number> {
    const tops = new Map<unknown, number>();
    for (const item of items) {
      const row = this.rowFor(item, items);
      if (row) tops.set(item, row.getBoundingClientRect().top);
    }
    return tops;
  }

  /**
   * Scroll anchoring: scrolls the list so the moved item's row stays where it
   * was on screen, but only when the row was inside the ANCHOR_ZONE on the side
   * it is moving toward. Otherwise the row moves freely toward that zone.
   */
  private anchorScroll(item: unknown, topsBefore: Map<unknown, number>, offset: -1 | 1): void {
    const list = this.list;
    const row = list && this.rowFor(item, list);
    const topBefore = topsBefore.get(item);
    if (!row || topBefore === undefined || !this.listEl) return;

    const rowRect = row.getBoundingClientRect();
    const listRect = this.listEl.getBoundingClientRect();
    const rowCentreBefore = topBefore + rowRect.height / 2;
    const zoneStart = offset === 1
      ? listRect.top + listRect.height * (1 - ANCHOR_ZONE)
      : listRect.top + listRect.height * ANCHOR_ZONE;
    const inAnchorZone = offset === 1 ? rowCentreBefore > zoneStart : rowCentreBefore < zoneStart;
    if (!inAnchorZone) return;

    this.listEl.scrollTop += rowRect.top - topBefore;
  }

  /** FLIP: slides each row from its old screen position to its new one, instead of jumping. */
  private playFlip(items: unknown[], topsBefore: Map<unknown, number>): void {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    for (const item of items) {
      const row = this.rowFor(item, items);
      const topBefore = topsBefore.get(item);
      if (!row || topBefore === undefined || typeof row.animate !== 'function') continue;
      const shift = topBefore - row.getBoundingClientRect().top;
      if (shift === 0) continue;
      row.animate(
        [{ transform: `translateY(${shift}px)` }, { transform: 'translateY(0)' }],
        { duration: 200, easing: 'ease-out' },
      );
    }
  }

  onListKeydown(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, select, [contenteditable]')) return;
    if (this.selectedItems.length === 0) return;

    if (event.key === 'Delete') {
      if (this.disableDelete) return;
      void this.deleteSelectedItems();
      return;
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (this.disableSort || this.selectedItems.length !== 1) return;
      event.preventDefault();
      this.moveItem(this.activeItem, event.key === 'ArrowUp' ? -1 : 1);
    }
  }

  selectItem(item: unknown, event?: MouseEvent) {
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
    if (this.disableDelete) return;
    // Captured before the await: the confirmation yields, so neither
    // `this.list` nor `this.selectedItems` is guaranteed to still describe
    // the list these items came from.
    const items = this.list;
    if (!items) {
      this.messageDisplay.displayMessage('No list selected', DisplayType.Warning);
      return;
    }
    if (this.selectedItems.length === 0) {
      this.messageDisplay.displayMessage('No items selected', DisplayType.Warning);
      return;
    }
    const selected = this.selectedItems;
    const confirmed = await this.messageDisplay.confirmMessage(
      {
        messageText: selected.length === 1
          ? 'Delete this item?'
          : `Delete ${selected.length} items?`,
        confirmText: 'Delete',
      },
      true,
      this
    );
    if (!confirmed) return;
    // Bottom-up: removing an index shifts every later one down, so the
    // indices still pending are all below the one being spliced out.
    const indices = selected
      .map(item => items.indexOf(item))
      .filter(index => index !== -1)
      .sort((a, b) => b - a);
    const removed = indices.map(index => items.splice(index, 1)[0]);
    this.onReorder?.(items);
    this.onDelete?.(removed);
    this.selectedItems = [];
    this.messageDisplay.displayMessage(
      indices.length === 1 ? 'Item deleted' : `${indices.length} items deleted`,
      DisplayType.Success
    );
  }
}
