import { bindable, BindingMode } from 'aurelia';
import { ChatSession } from '../models/ChatSession';
import { Workspace } from '../models/Workspace';
import type { MasterDetailPaneOption } from './lib/master-detail-view/master-detail-view';
import { SummarySessionMaster } from './summary-session-master';
import { ChatSessionMaster } from './chat-session-master';
import { ChatSessionInfoDetail } from './chat-session-info-detail';
import { SummaryItemView } from './summary-item-view';

/** A workspace's chat sessions in the master pane; the selected session's info or items in the detail pane. */
export class WorkspaceView {
  @bindable workspace: Workspace | null = null;
  @bindable({ mode: BindingMode.twoWay }) selected: ChatSession | null = null;

  readonly masters: MasterDetailPaneOption[] = [
    { label: 'Summary', component: SummarySessionMaster },
    { label: 'Chat', component: ChatSessionMaster },
  ];

  readonly details: MasterDetailPaneOption[] = [
    { label: 'Info', component: ChatSessionInfoDetail },
    { label: 'Items', component: SummaryItemView },
  ];
}
