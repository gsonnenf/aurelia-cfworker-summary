import { bindable, BindingMode } from 'aurelia';
import { ChatSession } from '../../../models/ChatSession';
import { SummarySession } from '../../../models/SummarySession';
import { SummaryItem } from '../../../models/SummaryItem';
import type { MasterDetailContext, MasterDetailPaneOption } from '../../lib/master-detail-view/master-detail-view';
import { SummarySessionItemsMaster } from './summary-session-items-master';
import { SummaryProvenanceDetail } from './summary-provenance-detail';

/** A session's summaries in the master pane, the selected summary's provenance in the detail pane. */
export class SummarySessionItemsView {
  @bindable summarySession: SummarySession | null = null;
  @bindable({ mode: BindingMode.twoWay }) selected: SummaryItem | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** The summary session shown: the context's chat session's summary session as a pane, otherwise the bound summary session. */
  get currentSummarySession(): SummarySession | null {
    if (this.context) return (this.context.currentItem as ChatSession | null | undefined)?.summarySession ?? null;
    return this.summarySession;
  }

  activate(context: MasterDetailContext): void {
    this.context = context;
  }

  readonly masters: MasterDetailPaneOption[] = [
    { label: 'Items', component: SummarySessionItemsMaster },
  ];

  readonly details: MasterDetailPaneOption[] = [
    { label: 'Provenance', component: SummaryProvenanceDetail },
  ];
}
