import { CustomElement } from 'aurelia';
import type { MasterDetailContext } from '../components/lib/master-detail-view/master-detail-view';

export interface MockItem {
  id: number;
  name: string;
  description: string;
}

export const createMockItems = (): MockItem[] => [
  { id: 1, name: 'Alpha', description: 'The first mock item.' },
  { id: 2, name: 'Bravo', description: 'The second mock item.' },
  { id: 3, name: 'Charlie', description: 'The third mock item.' },
  { id: 4, name: 'Delta', description: 'The fourth mock item.' },
  { id: 5, name: 'Echo', description: 'The fifth mock item.' },
];

class MockPane {
  context!: MasterDetailContext;

  activate(context: MasterDetailContext): void {
    this.context = context;
  }
}

export const MockMasterNameView = CustomElement.define(
  {
    name: 'mock-master-name-view',
    template: `
      <div class="md-default-list">
        <div class="md-default-row"
             repeat.for="item of context.currentList"
             selected.class="item === context.currentItem"
             click.trigger="context.currentItem = item">\${item.name}</div>
      </div>
    `,
  },
  class extends MockPane {},
);

export const MockMasterNameIdView = CustomElement.define(
  {
    name: 'mock-master-name-id-view',
    template: `
      <div class="md-default-list">
        <div class="md-default-row"
             repeat.for="item of context.currentList"
             selected.class="item === context.currentItem"
             click.trigger="context.currentItem = item">
          <div>Name: \${item.name}</div>
          <div>Id: \${item.id}</div>
        </div>
      </div>
    `,
  },
  class extends MockPane {},
);

export const MockDetailDescriptionView = CustomElement.define(
  {
    name: 'mock-detail-description-view',
    template: `
      <div class="md-default-detail" if.bind="context.currentItem">\${context.currentItem.description}</div>
    `,
  },
  class extends MockPane {},
);

export const MockDetailFullView = CustomElement.define(
  {
    name: 'mock-detail-full-view',
    template: `
      <div class="md-default-detail" if.bind="context.currentItem">
        <div>Name: \${context.currentItem.name}</div>
        <div>Id: \${context.currentItem.id}</div>
        <div>Description: \${context.currentItem.description}</div>
      </div>
    `,
  },
  class extends MockPane {},
);
