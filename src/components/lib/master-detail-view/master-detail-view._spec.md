` Create the following component:

# Summary
A two-pane layout: a master pane and a detail pane separated by a draggable
splitter. Each pane offers a set of components, chosen at runtime through a
row of tabs beneath it. The master and detail components share the current
list and current item owned by the layout, and the panes can swap sides.

# Files
- src/components/lib/master-detail-view/master-detail-view.css
- src/components/lib/master-detail-view/master-detail-view.ts
- src/components/lib/master-detail-view/master-detail-view.html

# Specs
- The exported class is `MasterDetailView`, so the convention plugin names the
  element `<master-detail-view>`.
- Usable as a building block for more complex components.
- The layout does not know what its panes show. It owns `currentList` and
  `currentItem` but does nothing with them beyond handing them to the
  composed components.

## Layout
- By default the master pane is on the left and the detail pane on the right.
- A `<ui-splitter direction="horizontal">` from
  `@aurelia-ui-toolkits/headless` sits between the panes, used the same way
  as in `summary-list-view`.
- The splitter resizes the pane named by `sized-pane` (default the master).
  The other pane fills the remaining width.
- `master-size`, `master-min` and `master-max` pass through to the splitter's
  `size`, `min` and `max`.
- The splitter styling matches `summary-list-view`: a 16px track, a grip
  `span`, `col-resize` cursor, and the accent colour on hover and
  `:focus-visible`.
- Each pane is a column: the composed component fills the space and the tab
  row sits at the bottom.
- The composed component scrolls on its own (`overflow: auto`,
  `min-height: 0`, `min-width: 0`), so long content never pushes the tab row
  out of the pane.
- The tab row has a minimum height of 32px, so it keeps its height when it
  has no tabs.
- The component fills its host's height. The host sets the size.

## Pane options
- `masterComponentList` and `detailComponentList` are arrays of pane options:

  ```ts
  interface PaneOption {
    label: string;
    component: unknown; // component class, instance, or registered element name
  }
  ```

- `component` accepts anything `<au-compose>` accepts as `component`.
- The `PaneOption` interface is exported from `master-detail-view.ts`.
- A `null`, `undefined` or empty array makes that pane fall back to its
  default component. See Default panes.

## Default panes
- The default master is used only when `masterComponentList` is `null`,
  `undefined` or empty. The default detail is used only when
  `detailComponentList` is `null`, `undefined` or empty.
- Each side is decided on its own, so a host can supply master components and
  leave the detail to the default, or the reverse.
- A pane showing its default keeps its tab row, which is empty.
- Supplying a non-empty array replaces the default at runtime. Emptying the
  array brings the default back.
- The defaults receive the same `MasterDetailContext` through
  `activate(model)` as any other pane component.
- The defaults have no files of their own. Both are defined inside
  `master-detail-view.ts` with `CustomElement.define({ name, template },
  class { ... })`, with the template as an inline string.
- They are not exported. Only `MasterDetailView` uses them.
- Both definitions sit outside the class, below `MasterDetailView` at the
  bottom of `master-detail-view.ts`, inside a comment banner that marks the
  section as the default views.
- A single module-level `defaultOptions` constant, defined below the default
  views, holds the master and detail default `PaneOption`s. All instances
  share it; each `<au-compose>` still creates its own view.
- The layout composes a default through the same `<au-compose>` as a pane
  option, so default and supplied panes share one code path.
- Their styling lives in `master-detail-view.css`, under class names
  prefixed `md-default-`.

### Default master (`default-master-view`)
- Shows the items of `context.currentList`, one row per item.
- Each row is labelled "Item #", where # is the item's index in the array
  (`Item 0`, `Item 1`, ...).
- Shows "No list selected" while `context.currentList` is `null`,
  `undefined` or empty.
- Single selection: clicking a row sets `context.currentItem` to that item.
- Clicking the already selected row does nothing. It does not deselect.
- The row whose item is `context.currentItem` is highlighted with the same
  accent as the selected tab.

### Default detail (`default-detail-view`)
- Shows "No item selected" while `context.currentItem` is `null` or
  `undefined`.
- Otherwise shows the label of `context.currentItem`, the same "Item #" the
  default master shows for it, where # is the item's index in
  `context.currentList`.

## Tabs
- A `<ui-tabs>` from `@aurelia-ui-toolkits/headless` sits beneath each pane,
  with one `<ui-tab>` per pane option, showing its `label`.
- `<ui-tabs>` is a tab strip only. The pane renders the selected option's
  component through `<au-compose>`.
- Clicking a tab composes that option's component into the pane above it.
  The previous component is deactivated and the new one activated by
  `<au-compose>`.
- Arrow keys, Home and End move between tabs and select as they go. This is
  built into `<ui-tabs>`.
- The first option is selected by default. `<ui-tabs>` does this itself
  when its value starts undefined.
- A pane with one option still shows its single tab.
- `master-tab` and `detail-tab` hold the selected option of each pane. They
  are two-way, so the host can read the active tab or switch it.
- Replacing `masterComponentList` or `detailComponentList` keeps the
  selected option if it is still in the new array, and falls back to the
  first option otherwise.
- Tab styling is local to the component: the selected tab uses the same
  accent colour as the splitter, read from `[data-selected]`.

## Current list and current item
- The layout owns `currentList`, the array of items the master shows, and
  `currentItem`, the item selected in it.
- `currentList` is bound from the host. `currentItem` is two-way, so the
  host can read or set the selection.
- Both composed components receive the same context object through
  `activate(model)`:

  ```ts
  interface MasterDetailContext {
    currentList: unknown[] | null;
    currentItem: unknown;
  }
  ```

- `MasterDetailContext` is exported from `master-detail-view.ts` beside
  `PaneOption`.
- The layout keeps one context object for its lifetime and updates its
  properties when `currentList` or `currentItem` change, so a composed
  component that holds the context sees every change.
- The master selects an item by setting `context.currentItem`. The layout
  passes that back to its own `currentItem`, so the host sees it. The detail
  reads `context.currentItem`.
- `currentList` and `currentItem` survive tab switches in either pane. A
  newly composed master or detail picks up the existing values.
- The layout never clears `currentItem` itself. Clearing it is up to the
  master or the host.

## Swapping
There are two kinds of swapping, and they work independently.

### Swap content
- Selecting a different tab, or setting `master-tab` / `detail-tab`,
  replaces that pane's component in place.
- Swapping content does not reset the splitter size, `currentList` or
  `currentItem`.

### Swap sides
- `swapped` set to `true` puts the master pane on the right and the detail
  pane on the left. Each pane's tabs move with it.
- The splitter still sizes the master pane, wherever it is. Dragging toward
  the master pane shrinks it.
- Swapping sides keeps the master width, the selected tabs, `currentList`
  and `currentItem`, and does not recreate either composed component, so
  their state (scroll position, focus) survives.

## Table of attributes
| Binding | Values | Default | Purpose |
| --- | --- | --- | --- |
| `master-component-list` | `PaneOption[]` \| `null` | `[]` | Components offered in the master pane, one tab each. Empty or `null` shows the default master. |
| `detail-component-list` | `PaneOption[]` \| `null` | `[]` | Components offered in the detail pane, one tab each. Empty or `null` shows the default detail. |
| `master-tab` | `PaneOption` | first of `master-component-list` | Selected master option. Two-way. |
| `detail-tab` | `PaneOption` | first of `detail-component-list` | Selected detail option. Two-way. |
| `current-list` | `unknown[]` \| `null` | `null` | Items shown by the master. Passed to the panes as `context.currentList`. |
| `current-item` | `unknown` | `undefined` | Item selected in the master, read by the detail. Two-way. |
| `sized-pane` | `'master'` \| `'detail'` | `'master'` | Pane the splitter sizes; the other fills. |
| `master-size` | number (px) | `260` | Starting width of the sized pane. |
| `master-min` | number (px) | `160` | Smallest width the splitter allows. |
| `master-max` | number (px) | `600` | Largest width the splitter allows. |
| `swapped` | boolean | `false` | `true` puts the master pane on the right. |

## Example usage

### 0. Defaults only

With no component lists bound, the master lists `current-list` as "Item 0",
"Item 1", ... and the detail shows the label of the clicked one. With no
`current-list` bound, they show "No list selected" and "No item selected".

```html
<import from="./components/lib/master-detail-view/master-detail-view"></import>
<master-detail-view current-list.bind="items"></master-detail-view>
```

### 1. One component per pane

Each pane shows a single tab.

```html
<import from="./components/lib/master-detail-view/master-detail-view"></import>
<master-detail-view
  master-component-list.bind="masters"
  detail-component-list.bind="details">
</master-detail-view>
```

```ts
import { PaneOption } from './components/lib/master-detail-view/master-detail-view';
import { ListPane } from './components/list-pane';
import { ItemPane } from './components/item-pane';

export class MyApp {
  masters: PaneOption[] = [{ label: 'Lists', component: ListPane }];
  details: PaneOption[] = [{ label: 'Items', component: ItemPane }];
}
```

### 2. Several tabs per pane

```ts
export class MyApp {
  masters: PaneOption[] = [
    { label: 'Lists', component: ListPane },
    { label: 'Tags', component: TagPane },
  ];
  details: PaneOption[] = [
    { label: 'Items', component: ItemPane },
    { label: 'History', component: HistoryPane },
  ];
}
```

### 3. Writing and reading the current item

The master sets the current item, and the detail renders it.

```ts
import { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class ListPane {
  context!: MasterDetailContext;
  activate(context: MasterDetailContext) { this.context = context; }

  select(item: unknown) {
    this.context.currentItem = item;
  }
}

export class ItemPane {
  context!: MasterDetailContext;
  activate(context: MasterDetailContext) { this.context = context; }
}
```

```html
<!-- list-pane.html -->
<div repeat.for="item of context.currentList" click.trigger="select(item)">${item.label}</div>

<!-- item-pane.html -->
<div if.bind="context.currentItem">${context.currentItem.label}</div>
```

### 4. Host reads the current item and switches tabs

```html
<master-detail-view
  master-component-list.bind="masters"
  detail-component-list.bind="details"
  detail-tab.bind="detailTab"
  current-list.bind="items"
  current-item.bind="selection">
</master-detail-view>
<span>${selection ? 'One item selected' : 'Nothing selected'}</span>
<button click.trigger="detailTab = details[1]">Show history</button>
```

### 5. Swap sides

```html
<master-detail-view
  master-component-list.bind="masters"
  detail-component-list.bind="details"
  swapped.bind="masterOnRight">
</master-detail-view>
<button click.trigger="masterOnRight = !masterOnRight">Flip panes</button>
```

### 6. Custom splitter limits

```html
<master-detail-view
  master-component-list.bind="masters"
  detail-component-list.bind="details"
  master-size="320"
  master-min="200"
  master-max="800">
</master-detail-view>
```
