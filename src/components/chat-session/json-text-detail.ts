import { bindable } from 'aurelia';
import type { MasterDetailContext } from '../lib/master-detail-view/master-detail-view';

/** Debug detail pane: shows the selected item as JSON text. */
export class JsonTextDetail {
  @bindable item: unknown = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  activate(context: MasterDetailContext): void {
    this.context = context;
  }

  get current(): unknown {
    return this.context ? this.context.currentItem : this.item;
  }
}
