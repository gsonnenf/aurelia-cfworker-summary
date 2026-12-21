import { createFixture } from '@aurelia/testing';
import { CustomElement, Registration } from 'aurelia';
import { assert, beforeEach, describe, it } from 'vitest';
import { SortableList } from '../src/components/lib/sortable-list/sortable-list';
import { IUiMessageDisplay } from '../src/contracts/ui/IDisplayMessage';
import { IUiContextMenu } from '../src/contracts/ui/IContextMenu';

const TestItem = CustomElement.define(
  { name: 'test-item', template: '${text}' },
  class {
    text = '';
    activate(model: string) { this.text = model; }
  },
);

const flush = (): Promise<void> => new Promise((r) => setTimeout(r, 10));

let confirmCalls: number;
let menuCalls: number;

const messageStub = {
  displayMessage: () => undefined,
  confirmMessage: () => { confirmCalls++; return Promise.resolve(false); },
};
const menuStub = {
  show: () => { menuCalls++; },
};

beforeEach(() => {
  confirmCalls = 0;
  menuCalls = 0;
});

async function mount(flags = '', extra: Record<string, unknown> = {}) {
  const template = `
    <sortable-list items.bind="items"
                   item-component.bind="itemComponent"
                   create-item.bind="createItem"
                   ${flags}></sortable-list>`;
  const host = {
    items: ['a', 'b', 'c'],
    itemComponent: TestItem,
    createItem: () => 'new',
    ...extra,
  };
  const { appHost } = await createFixture(template, host, [
    SortableList,
    Registration.instance(IUiMessageDisplay, messageStub),
    Registration.instance(IUiContextMenu, menuStub),
  ]).started;

  const rows = () => [...appHost.querySelectorAll<HTMLElement>('sortable-list-row')];
  const list = () => appHost.querySelector<HTMLElement>('.sl-list')!;

  return {
    host,
    has: (selector: string) => appHost.querySelector(selector) !== null,
    rows,
    click: async (index: number, init: MouseEventInit = {}) => {
      rows()[index].dispatchEvent(new MouseEvent('click', { bubbles: true, ...init }));
      await flush();
    },
    rightClick: async (index: number) => {
      rows()[index].dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      await flush();
    },
    key: async (key: string) => {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      list().dispatchEvent(event);
      await flush();
      return event;
    },
  };
}

describe('sortable-list', () => {
  describe('defaults', () => {
    it('shows the sort pane, add button and delete button', async () => {
      const f = await mount();
      assert.isTrue(f.has('.slr-button-group'));
      assert.isTrue(f.has('.sl-add-button'));
      assert.isTrue(f.has('.sl-trash-button'));
    });
  });

  describe('arrow keys', () => {
    it('ArrowDown moves the selected item down', async () => {
      const f = await mount();
      await f.click(0);
      const event = await f.key('ArrowDown');
      assert.deepEqual(f.host.items, ['b', 'a', 'c']);
      assert.isTrue(event.defaultPrevented);
    });

    it('ArrowUp moves the selected item up', async () => {
      const f = await mount();
      await f.click(2);
      await f.key('ArrowUp');
      assert.deepEqual(f.host.items, ['a', 'c', 'b']);
    });

    it('does nothing at the edge of the list', async () => {
      const f = await mount();
      await f.click(0);
      await f.key('ArrowUp');
      assert.deepEqual(f.host.items, ['a', 'b', 'c']);
    });

    it('does nothing with more than one item selected', async () => {
      const f = await mount();
      await f.click(0);
      await f.click(1, { ctrlKey: true });
      await f.key('ArrowDown');
      assert.deepEqual(f.host.items, ['a', 'b', 'c']);
    });

    it('does nothing with nothing selected', async () => {
      const f = await mount();
      await f.key('ArrowDown');
      assert.deepEqual(f.host.items, ['a', 'b', 'c']);
    });
  });

  describe('disable-sort', () => {
    it('removes the sort pane', async () => {
      const f = await mount('disable-sort');
      assert.isFalse(f.has('.slr-button-group'));
    });

    it('ignores the arrow keys', async () => {
      const f = await mount('disable-sort');
      await f.click(0);
      await f.key('ArrowDown');
      assert.deepEqual(f.host.items, ['a', 'b', 'c']);
    });

    it('accepts a bound value', async () => {
      const f = await mount('disable-sort.bind="off"', { off: false });
      assert.isTrue(f.has('.slr-button-group'));
    });
  });

  describe('hide-sort', () => {
    it('removes the sort pane', async () => {
      const f = await mount('hide-sort');
      assert.isFalse(f.has('.slr-button-group'));
    });

    it('still reorders with the arrow keys', async () => {
      const f = await mount('hide-sort');
      await f.click(0);
      await f.key('ArrowDown');
      assert.deepEqual(f.host.items, ['b', 'a', 'c']);
    });
  });

  describe('disable-add', () => {
    it('removes the add button', async () => {
      const f = await mount('disable-add');
      assert.isFalse(f.has('.sl-add-button'));
    });

    it('does not open the add menu on right-click', async () => {
      const f = await mount('disable-add');
      await f.rightClick(0);
      assert.equal(menuCalls, 0);
    });

    it('right-click opens the add menu by default', async () => {
      const f = await mount();
      await f.rightClick(0);
      assert.equal(menuCalls, 1);
    });
  });

  describe('disable-delete', () => {
    it('removes the delete button', async () => {
      const f = await mount('disable-delete');
      assert.isFalse(f.has('.sl-trash-button'));
    });

    it('ignores the Delete key', async () => {
      const f = await mount('disable-delete');
      await f.click(0);
      await f.key('Delete');
      assert.equal(confirmCalls, 0);
    });

    it('Delete key asks for confirmation by default', async () => {
      const f = await mount();
      await f.click(0);
      await f.key('Delete');
      assert.equal(confirmCalls, 1);
    });
  });

  describe('hide-crud-ui', () => {
    it('removes the add and delete bar', async () => {
      const f = await mount('hide-crud-ui');
      assert.isFalse(f.has('.sl-controls'));
    });

    it('keeps the Delete key and right-click add working', async () => {
      const f = await mount('hide-crud-ui');
      await f.click(0);
      await f.key('Delete');
      await f.rightClick(0);
      assert.equal(confirmCalls, 1);
      assert.equal(menuCalls, 1);
    });
  });
});
