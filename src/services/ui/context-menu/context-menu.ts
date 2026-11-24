import type { ContextMenuItem } from '../../../contracts/ui/IContextMenu';

/**
 * The menu the {@link ContextMenuPopover} service shows. Not meant to be used
 * as a tag in app templates: the service owns its only instance.
 *
 * Rendered with the Popover API, so it sits in the browser's top layer above
 * every other element, and `popover="auto"` closes it on an outside click or
 * Escape without any listeners of our own.
 */
export class ContextMenu {
  private static readonly edgeMargin = 4;

  items: ContextMenuItem[] = [];
  positioned = false;
  popoverElement!: HTMLElement;

  open(items: ContextMenuItem[], x: number, y: number) {
    this.items = items;
    this.positioned = false;
    if (!this.popoverElement.matches(':popover-open')) {
      this.popoverElement.showPopover();
    }
    // One frame lets the repeat render the new items before measuring.
    requestAnimationFrame(() => this.position(x, y));
  }

  choose(item: ContextMenuItem) {
    this.popoverElement.hidePopover();
    item.callback();
  }

  /** Opens at the pointer, flipping left/up if it would overflow, then clamps inside the frame. */
  private position(pointerX: number, pointerY: number) {
    const menu = this.popoverElement;
    const margin = ContextMenu.edgeMargin;
    const { width, height } = menu.getBoundingClientRect();
    const frameWidth = window.innerWidth;
    const frameHeight = window.innerHeight;

    let x = pointerX + width > frameWidth ? pointerX - width : pointerX;
    let y = pointerY + height > frameHeight ? pointerY - height : pointerY;

    x = Math.min(Math.max(x, margin), frameWidth - width - margin);
    y = Math.min(Math.max(y, margin), frameHeight - height - margin);

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    this.positioned = true;
  }
}
