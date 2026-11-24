import { DI } from 'aurelia';
import type { RegistryKey } from './IDisplayMessage';

/** One entry in a context menu: the text shown and what runs when it is chosen. */
export interface ContextMenuItem {
  displayName: string;
  callback: () => void;
}

/**
 * What to show and where. `x`/`y` are viewport coordinates, typically the
 * `clientX`/`clientY` of the right-click that opened the menu.
 */
export interface ContextMenuOptions {
  items: ContextMenuItem[];
  x: number;
  y: number;
}

/**
 * Shows a right-click context menu.
 *
 * The token has no default implementation on purpose. Register the
 * implementation at startup instead:
 *
 * ```ts
 * Aurelia.register(Registration.singleton(IUiContextMenu, ContextMenuDebug))
 * ```
 */
export interface IUiContextMenu {
  /**
   * @param options The items to list and the viewport position to open at.
   * @param callerIdentifier The control, component or element that raised it.
   *   Either an instance (`this`) or its class, so a display can key
   *   per-caller settings off whichever it has config for.
   */
  show(options: ContextMenuOptions, callerIdentifier?: RegistryKey): void;
}

export const IUiContextMenu = DI.createInterface<IUiContextMenu>('IUiContextMenu');
