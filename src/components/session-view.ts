import { bindable, BindingMode } from 'aurelia';
import { ChatSession } from '../models/ChatSession';
import type { MasterDetailPaneOption } from './lib/master-detail-view/master-detail-view';
import { SummarySessionMaster } from './summary-session-master';
import { SummaryInfoDetail } from './summary-info-detail';
import { SummaryItemView } from './summary-item-view';

/** Sessions in the master pane; the selected session's info or items in the detail pane. */
export class SessionView {
  @bindable sessions: ChatSession[] = [];
  @bindable({ mode: BindingMode.twoWay }) selected: ChatSession | null = null;

  readonly masters: MasterDetailPaneOption[] = [
    { label: 'Summary', component: SummarySessionMaster },
  ];

  readonly details: MasterDetailPaneOption[] = [
    { label: 'Info', component: SummaryInfoDetail },
    { label: 'Items', component: SummaryItemView },
  ];
}
