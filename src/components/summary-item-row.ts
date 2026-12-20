import { bindable } from 'aurelia';
import { SummaryItem } from '../models/SummaryItem';

export class SummaryItemRow {
  @bindable summaryItem!: SummaryItem;
  @bindable canMoveUp = false;
  @bindable canMoveDown = false;
  @bindable moveUp?: () => void;
  @bindable moveDown?: () => void;
}
