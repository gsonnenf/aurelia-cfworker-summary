import { bindable } from 'aurelia';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

/** Shows the provenance passed in as formatted JSON. */
export class SummaryProvenanceDetail {
  @bindable summary: unknown = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  activate(context: MasterDetailContext): void {
    this.context = context;
  }

  get provenance(): unknown {
    return this.context ? this.context.currentItem : this.summary;
  }

  get provenanceJson(): string {
    return JSON.stringify(this.provenance, null, 2);
  }
}
