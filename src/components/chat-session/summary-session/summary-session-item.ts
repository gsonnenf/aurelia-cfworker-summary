import { SummaryItem } from '../../../models/SummaryItem';

export class SummarySessionItem {
  summaryItem: SummaryItem | null = null;

  activate(item: SummaryItem): void {
    this.summaryItem = item;
  }
}
