import { SummaryProvenance } from './SummaryProvenance';

export class SummaryItem {
  constructor(
    public id: string,
    public order: number,
    public summaryContent: string,
    public provenanceContent: SummaryProvenance = new SummaryProvenance(),
  ) {}
}