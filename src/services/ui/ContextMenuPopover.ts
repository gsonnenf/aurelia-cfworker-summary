import { IAurelia, IContainer, resolve } from 'aurelia';
import type { ContextMenuOptions, IUiContextMenu } from '../../contracts/ui/IContextMenu';
import { ContextMenu } from './context-menu/context-menu';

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
    void this.ensureHost().then(host => host.menu?.open(options.items, options.x, options.y));
  }

  private ensureHost(): Promise<MenuHost> {
    return this.#hostReady ??= this.createHost();
  }

  private async createHost(): Promise<MenuHost> {
    const hostElement = document.createElement('div');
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
