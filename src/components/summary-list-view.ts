import { bindable, resolve } from 'aurelia';
import { SummaryList } from '../models/SummaryList';
import { SummaryItem } from '../models/SummaryItem';
import { DisplayType, IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';

interface ContextMenuItem {
  label: string;
  action: () => void;
}


export class SummaryListView {
  @bindable lists: SummaryList[] = [];
  @bindable selected: SummaryList | null = null;

  /**
   * The selected summaries of the selected list, in click order. Multi-select
   * is additive on ctrl-click (cmd on macOS); a plain click replaces it.
   *
   * Always reassigned rather than mutated, so the bindable notifies and the
   * template's `includes` re-evaluates without relying on array observation.
   */
  @bindable selectedItems: SummaryItem[] = [];

  private readonly messageDisplay = resolve(IUiMessageDisplay);

  readonly masterAddMenuItems: ContextMenuItem[] = [
    { label: 'Placeholder 1', action: () => this.messageDisplay.displayMessage('List add: Placeholder 1', DisplayType.Info) },
    { label: 'Placeholder 2', action: () => this.messageDisplay.displayMessage('List add: Placeholder 2', DisplayType.Info) },
  ];

  readonly detailAddMenuItems: ContextMenuItem[] = [
    { label: 'Placeholder 1', action: () => this.messageDisplay.displayMessage('Item add: Placeholder 1', DisplayType.Info) },
    { label: 'Placeholder 2', action: () => this.messageDisplay.displayMessage('Item add: Placeholder 2', DisplayType.Info) },
  ];

  openMenuItems: ContextMenuItem[] | null = null;
  menuPositioned = false;
  menuElement?: HTMLElement;
  private static readonly menuEdgeMargin = 4;

  private readonly onDocumentPointerDown = (event: PointerEvent) => {
    if (this.openMenuItems && !this.menuElement?.contains(event.target as Node)) {
      this.closeMenu();
    }
  };

  private readonly onDocumentKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.closeMenu();
    }
  };

  attached() {
    document.addEventListener('pointerdown', this.onDocumentPointerDown);
    document.addEventListener('keydown', this.onDocumentKeyDown);
  }

  detaching() {
    document.removeEventListener('pointerdown', this.onDocumentPointerDown);
    document.removeEventListener('keydown', this.onDocumentKeyDown);
  }

  openMenu(which: 'master' | 'detail', event: MouseEvent) {
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    this.menuPositioned = false;
    this.openMenuItems = which === 'master' ? this.masterAddMenuItems : this.detailAddMenuItems;
    requestAnimationFrame(() => this.positionMenu(pointerX, pointerY));
  }

  private positionMenu(pointerX: number, pointerY: number) {
    const menu = this.menuElement;
    if (!this.openMenuItems || !menu) return;

    const margin = SummaryListView.menuEdgeMargin;
    const { width, height } = menu.getBoundingClientRect();
    const frameWidth = window.innerWidth;
    const frameHeight = window.innerHeight;

    let x = pointerX + width > frameWidth ? pointerX - width : pointerX;
    let y = pointerY + height > frameHeight ? pointerY - height : pointerY;

    x = Math.min(Math.max(x, margin), frameWidth - width - margin);
    y = Math.min(Math.max(y, margin), frameHeight - height - margin);

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    this.menuPositioned = true;
  }

  run(item: ContextMenuItem) {
    this.closeMenu();
    item.action();
  }

  closeMenu() {
    this.openMenuItems = null;
  }

  binding() {
    if (!this.selected && this.lists.length > 0) {
      this.selected = this.lists[0];
    }
  }

  select(list: SummaryList) {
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
