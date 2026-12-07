import { bindable } from 'aurelia';
import { SummaryItem } from '../models/SummaryItem';

/** Shows the provenance of one summary. For now, just its editable content. */
export class SummaryProvenanceView {
  @bindable summary: SummaryItem | null = null;
}
