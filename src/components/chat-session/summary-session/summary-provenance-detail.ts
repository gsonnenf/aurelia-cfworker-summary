import { bindable } from 'aurelia';
import { SummaryItem } from '../../../models/SummaryItem';
import { SummaryProvenance } from '../../../models/SummaryProvenance';
import type { MasterDetailContext } from '../../lib/master-detail-view/master-detail-view';

/** Shows the selected summary item's provenance as formatted JSON. */
export class SummaryProvenanceDetail {
  /** Standalone only: the summary item whose provenance is shown. A pane uses the context's currentItem instead. */
  @bindable summaryItem: SummaryItem | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  activate(context: MasterDetailContext): void {
    this.context = context;
  }

  get provenance(): SummaryProvenance | null {
    const summaryItem = this.context
      ? (this.context.currentItem as SummaryItem | null | undefined)
      : this.summaryItem;
    return summaryItem?.provenanceContent ?? null;
  }
}
