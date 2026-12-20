import { IAurelia, IContainer, resolve } from 'aurelia';
import type { ContextMenuOptions, IUiContextMenu } from '../../contracts/ui/IContextMenu';
import { ContextMenu } from './context-menu/context-menu';

const HOST_ID = 'app-context-menu-host';

/** Binding context for the enhanced host; `component.ref` fills in `menu`. */
interface MenuHost {
  menu?: ContextMenu;
}

/**
 * Shows context menus through one shared {@link ContextMenu} element, mounted
 * on first use into a host appended to `<body>`. The element itself renders in
 * the top layer, so where the host sits in the DOM does not affect what it can
 * cover.
 */
export class ContextMenuPopover implements IUiContextMenu {
  readonly #aurelia = resolve(IAurelia);
  readonly #container = resolve(IContainer);
  #hostReady?: Promise<MenuHost>;

  show(options: ContextMenuOptions): void {
    this.ensureHost().then(
      host => host.menu?.open(options.items, options.x, options.y),
      (error: unknown) => console.error('[ContextMenuPopover] could not create the menu host', error),
    );
  }

  /** A failed attempt is not cached, so the next `show()` tries again. */
  private ensureHost(): Promise<MenuHost> {
    return this.#hostReady ??= this.createHost().catch((error: unknown) => {
      this.#hostReady = undefined;
      throw error;
    });
  }

  /**
   * Replaces any host left by an earlier instance, such as one from a
   * previous Storybook story, so `<body>` only ever holds one.
   */
  private async createHost(): Promise<MenuHost> {
    document.getElementById(HOST_ID)?.remove();
    const hostElement = document.createElement('div');
    hostElement.id = HOST_ID;
    hostElement.innerHTML = '<context-menu component.ref="menu"></context-menu>';
    document.body.appendChild(hostElement);

    const component: MenuHost = {};
    await this.#aurelia.enhance({
      host: hostElement,
      component,
      container: this.#container.createChild().register(ContextMenu),
    });
    return component;
  }
}
