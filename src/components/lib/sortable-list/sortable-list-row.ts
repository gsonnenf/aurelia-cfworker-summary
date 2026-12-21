import { bindable } from 'aurelia';

export class SortableListRow {
  @bindable item: unknown;
  @bindable itemComponent: unknown;
  @bindable sortable = true;
  @bindable canMoveUp = false;
  @bindable canMoveDown = false;
  @bindable moveUp?: () => void;
  @bindable moveDown?: () => void;
}
