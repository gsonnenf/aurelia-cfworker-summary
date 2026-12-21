import type { Meta, StoryObj } from '@aurelia/storybook';
import { CustomElement, Registration, resolve } from 'aurelia';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import type { ContextMenuItem } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const DEFAULT_COLOR = '#f3f4f6';

/**
 * Host for the story: a box that opens the context menu on right-click, and
 * whose colour the menu items change. The service is injected rather than
 * constructed, so the story exercises the same DI path the app will use.
 *
 * Defined with `CustomElement.define` for the same reason as the
 * `DisplayFormSw` story's host: the template is inline because a
 * `.stories.ts` has no convention-paired `.html`.
 */
const ContextMenuHost = CustomElement.define(
  {
    name: 'context-menu-host',
    template: `
      <div style="padding: 1rem; font-family: system-ui, sans-serif;">
        <div contextmenu.trigger:prevent="openMenu($event)"
             style="width: 240px; height: 140px; display: flex; align-items: center;
                    justify-content: center; border: 1px dashed #888; border-radius: 6px;
                    background: \${color}; user-select: none;">
          Right-click me
        </div>
        <p>Last chosen: \${lastChosen}</p>
      </div>`,
  },
  class {
    private readonly contextMenu = resolve(IUiContextMenu);

    color = DEFAULT_COLOR;
    lastChosen = '(nothing yet)';

    private readonly items: ContextMenuItem[] = [
      { displayName: 'Make it blue', callback: () => this.apply('Make it blue', '#bfdbfe') },
      { displayName: 'Make it green', callback: () => this.apply('Make it green', '#bbf7d0') },
      { displayName: 'Make it orange', callback: () => this.apply('Make it orange', '#fed7aa') },
      { displayName: 'Reset', callback: () => this.apply('Reset', DEFAULT_COLOR) },
    ];

    openMenu(event: MouseEvent) {
      this.contextMenu.show({ items: this.items, x: event.clientX, y: event.clientY }, this);
    }

    private apply(name: string, color: string) {
      this.color = color;
      this.lastChosen = name;
    }
  }
);

const meta: Meta = {
  title: 'Services/ContextMenuPopover',
  render: () => ({
    Component: ContextMenuHost,
    items: [Registration.singleton(IUiContextMenu, ContextMenuPopover)],
  }),
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};
