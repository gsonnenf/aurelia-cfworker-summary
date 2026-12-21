import type { MockRecord } from './sortable-list.mock';

export class MockRecordView {
  record: MockRecord | null = null;

  activate(record: MockRecord): void {
    this.record = record;
  }
}
