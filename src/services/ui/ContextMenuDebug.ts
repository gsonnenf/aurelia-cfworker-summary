import type { ContextMenuOptions, IUiContextMenu } from '../../contracts/ui/IContextMenu';
import type { RegistryKey } from '../../contracts/ui/IDisplayMessage';

export class ContextMenuDebug implements IUiContextMenu {
  show(options: ContextMenuOptions, callerIdentifier?: RegistryKey): void {
    console.log('[ContextMenuDebug] show', {
      x: options.x,
      y: options.y,
      callerIdentifier,
      items: options.items.map(item => item.displayName),
    });
  }
}
