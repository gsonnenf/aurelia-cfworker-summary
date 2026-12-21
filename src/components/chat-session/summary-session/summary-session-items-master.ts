import { bindable, BindingMode, watch } from 'aurelia';
import { SummarySession } from '../../../models/SummarySession';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummarySessionItem } from './summary-session-item';
import type { MasterDetailContext } from '../../lib/master-detail-view/master-detail-view';

export class SummarySessionItemsMaster {
  /** Standalone only: the summary session whose summary items are shown. A pane shows the context's currentList instead. */
  @bindable summarySession: SummarySession | null = null;

  @bindable({ mode: BindingMode.twoWay }) selectedItems: SummaryItem[] = [];
  @bindable({ mode: BindingMode.twoWay }) selectedItem: SummaryItem | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  readonly itemComponent = SummarySessionItem;

  /** The summary items shown: the context's currentList as a pane, otherwise the bound summary session's summaries. */
  get items(): SummaryItem[] | null {
    if (this.context) return (this.context.currentList as SummaryItem[] | null) ?? null;
    return this.summarySession?.summaries ?? null;
  }

  readonly createItem = (): SummaryItem => new SummaryItem(crypto.randomUUID(), 0, '');

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.selectedItem = (context.currentItem as SummaryItem | null) ?? null;
  }

  @watch((view: SummarySessionItemsMaster) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context || item === this.selectedItem) return;
    this.selectedItem = (item as SummaryItem | null) ?? null;
  }

  selectedItemChanged(item: SummaryItem | null): void {
    if (this.context && this.context.currentItem !== item) {
      this.context.currentItem = item;
    }
  }
}
