Create the following component:

# Summary
A vertical list of items the user can select, reorder, add and delete. The host supplies the component that renders each item; the list wraps it in a `sortable-list-row` with move up / move down buttons.

Based on `summary-item-master` and `summary-item-row`, with everything specific to `SummaryItem` moved to the host.

# Files
- src/components/lib/sortable-list/sortable-list.{ts,html,css}
- src/components/lib/sortable-list/sortable-list-row.{ts,html,css}

# Specs
- Exported classes `SortableList` and `SortableListRow` → `<sortable-list>`, `<sortable-list-row>`.
- Items are `unknown`. The list never reads or writes an item's properties; it compares by identity.
- Add, move and delete change the bound array in place (`splice`). The array is never replaced.

## sortable-list-row
- summary-item-row's box and move buttons, with `<au-compose component.bind="itemComponent" model.bind="item">` in place of the editable-label.
- The composed component receives the item itself in `activate(item)`.
- No default view: without `item-component` the row shows only the move buttons.
- Move buttons stop click propagation and are disabled by `can-move-up` / `can-move-down`.
- CSS classes are prefixed `slr-`.

## Layout
- Column: scrolling list of rows, toolbar at the bottom.
- The list scrolls on its own (`overflow-y: auto`, `min-height: 0`), so the toolbar stays visible.
- Fills its host's height. The host sets the size.
- CSS classes are prefixed `sl-`.

## Selection
- Plain click selects one item. Ctrl/Cmd-click adds or removes an item.
- `selected-items`: all selected items, in click order. Two-way. Always reassigned, never mutated.
- `selected-item`: the last of `selected-items`, or `null`. Two-way. Setting it selects only that item, or clears the selection if it is not in the list.
- Selected rows get the `selected` class: 3px accent left border and accent background.
- Replacing `items` clears the selection.

## Moving
- Move up / down swaps the item with its neighbour and selects it.
- Calls `on-reorder(items)` afterwards.
- The repeat recreates the moved item's row element, so rows are tracked by item, not by element. State held only in the moved row's DOM (open edit, focus) is lost.

### Scroll anchoring
- After a move, the list scrolls so the moved row stays at the same screen position.
- Applies only when the row's centre was inside `ANCHOR_ZONE` (0.65) of the visible list, on the side it is moving toward. Otherwise the row moves freely toward that zone.
- At the scroll limits the row moves normally.

### FLIP
- Every row whose screen position changed slides from its old position to its new one: `element.animate`, 200ms, `ease-out`.
- Skipped under `prefers-reduced-motion: reduce`, and where `element.animate` is unavailable (jsdom).

## Adding
- Requires `create-item`. Without it the add button is hidden and right-click only selects.
- Add button (`ti-plus`) inserts below the selection.
- Right-click opens Insert New Above / Insert New Below through `IUiContextMenu`. It first selects the row, unless the row is already selected.
- Above: before the topmost selected item. Below: after the bottommost. With nothing selected: top or end of the list.
- `create-item(index)` returns the new item; the list inserts and selects it, then calls `on-reorder`.

## Deleting
- Trash button (`ti-trash`), disabled with no selection.
- Delete key while the list has focus, ignored inside `input`, `textarea` and `[contenteditable]`.
- Confirms through `IUiMessageDisplay.confirmMessage`: "Delete this item?" / "Delete n items?".
- On confirm: removes the items, clears the selection, calls `on-reorder` then `on-delete(removed)`, shows "Item deleted" / "n items deleted".
- The list and selection are captured before the confirmation is awaited.

## Empty states
- `items` `null`: shows `no-list-text`.
- `items` empty: shows `empty-text`.
- Add or delete with no list shows a "No list selected" warning.

## As a master-detail-view pane
- `activate(context)` receives the `MasterDetailContext`.
- Items come from `context.currentList`. `selected-item` stays in sync with `context.currentItem` both ways.
- Bindables such as `item-component` cannot be set in a pane.

## Services
- `IUiMessageDisplay` (warnings, confirmation, toasts) and `IUiContextMenu` (row menu), resolved through DI.
- Imports contracts only, never implementations.

## Table of attributes
### `sortable-list`
| Binding | Values | Default | Purpose |
| --- | --- | --- | --- |
| `items` | `unknown[]` \| `null` | `null` | Items shown. Changed in place. |
| `item-component` | `unknown` | none | Component composed into each row. |
| `selected-item` | `unknown` | `null` | Active selected item. Two-way. |
| `selected-items` | `unknown[]` | `[]` | All selected items, in click order. Two-way. |
| `create-item` | `(index: number) => unknown` | none | Makes a new item. Enables adding. |
| `on-reorder` | `(items: unknown[]) => void` | none | Called after any add, move or delete. |
| `on-delete` | `(removed: unknown[]) => void` | none | Called with the deleted items. |
| `empty-text` | string | `'This list is empty.'` | Shown when `items` is empty. |
| `no-list-text` | string | `'No list selected.'` | Shown when `items` is `null`. |

### `sortable-list-row`
| Binding | Values | Default | Purpose |
| --- | --- | --- | --- |
| `item` | `unknown` | none | Item passed to the composed component. |
| `item-component` | `unknown` | none | Component composed into the row. |
| `can-move-up` / `can-move-down` | boolean | `false` | Enable the move buttons. |
| `move-up` / `move-down` | `() => void` | none | Called by the move buttons. |

## Example usage

### 1. Display component
```ts
export class TextView {
  item: { text: string } | null = null;
  activate(item: { text: string }) { this.item = item; }
}
```
```html
<!-- text-view.html -->
<div>${item.text}</div>
```

### 2. Bound list with selection and adding
```html
<import from="./components/lib/sortable-list/sortable-list"></import>
<sortable-list items.bind="items"
               item-component.bind="TextView"
               selected-item.bind="current"
               create-item.bind="newItem"></sortable-list>
```
```ts
export class MyApp {
  TextView = TextView;
  items = [{ text: 'One' }, { text: 'Two' }];
  current: unknown = null;
  newItem = () => ({ text: 'New item' });
}
```

### 3. Keeping a position field in step
```ts
renumber = (items: unknown[]) => (items as SummaryItem[]).forEach((s, i) => s.order = i);
```
```html
<sortable-list items.bind="summaries" item-component.bind="SummaryView" on-reorder.bind="renumber"></sortable-list>
```
