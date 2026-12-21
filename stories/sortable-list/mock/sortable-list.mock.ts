import { CustomElement } from 'aurelia';
import { EditableLabel } from '../../../src/components/lib/editable-label/editable-label';

export interface MockExampleItem {
  mockExampleText: string;
}

export const createMockExampleItems = (): MockExampleItem[] => [
  { mockExampleText: 'First example item' },
  { mockExampleText: 'Second example item' },
];

export const createNewMockExampleItem = (): MockExampleItem => ({ mockExampleText: 'New item' });

export const createMockNumberedItems = (): MockExampleItem[] =>
  Array.from({ length: 10 }, (_, index) => ({ mockExampleText: `Element ${index + 1}` }));

export type MockRecordStatus = 'draft' | 'active' | 'archived';

export interface MockRecord {
  name: string;
  status: MockRecordStatus;
  volume: number;
  startDate: string;
  endDate: string;
  enabled: boolean;
  favorite: boolean;
}

export const createMockRecords = (): MockRecord[] => [
  { name: 'Alpha', status: 'active', volume: 70, startDate: '2026-11-02', endDate: '2027-01-15', enabled: true, favorite: true },
  { name: 'Bravo', status: 'draft', volume: 20, startDate: '2026-12-01', endDate: '2027-02-28', enabled: false, favorite: false },
  { name: 'Charlie', status: 'archived', volume: 0, startDate: '2026-06-10', endDate: '2026-09-30', enabled: false, favorite: false },
  { name: 'Delta', status: 'active', volume: 45, startDate: '2026-10-15', endDate: '2027-03-31', enabled: true, favorite: false },
  { name: 'Echo', status: 'draft', volume: 90, startDate: '2027-01-05', endDate: '2027-04-30', enabled: true, favorite: true },
];

export const createNewMockRecord = (): MockRecord => ({
  name: 'New record',
  status: 'draft',
  volume: 50,
  startDate: '2027-01-01',
  endDate: '2027-01-31',
  enabled: false,
  favorite: false,
});

export const MockTextView = CustomElement.define(
  {
    name: 'mock-text-view',
    template: '<div>${text}</div>',
  },
  class {
    text = '';
    activate(item: string | MockExampleItem): void {
      this.text = typeof item === 'string' ? item : item.mockExampleText;
    }
  },
);

export const MockEditableLabelView = CustomElement.define(
  {
    name: 'mock-editable-label-view',
    template: '<editable-label value.bind="item.mockExampleText"></editable-label>',
    dependencies: [EditableLabel],
  },
  class {
    item: MockExampleItem | null = null;
    activate(item: MockExampleItem): void { this.item = item; }
  },
);
