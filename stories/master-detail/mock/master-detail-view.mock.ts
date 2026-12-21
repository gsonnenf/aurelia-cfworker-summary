import { CustomElement } from 'aurelia';
import {
  MasterDetailView,
  type MasterDetailContext,
  type MasterDetailPaneOption,
} from '../../../src/components/lib/master-detail-view/master-detail-view';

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

export interface MockGroup {
  id: number;
  name: string;
  description: string;
  items: MockItem[];
}

export const createMockGroups = (): MockGroup[] => [
  {
    id: 1,
    name: 'Greek',
    description: 'Letters of the Greek alphabet.',
    items: [
      { id: 11, name: 'Alpha', description: 'First Greek letter.' },
      { id: 12, name: 'Beta', description: 'Second Greek letter.' },
      { id: 13, name: 'Gamma', description: 'Third Greek letter.' },
    ],
  },
  {
    id: 2,
    name: 'NATO',
    description: 'The NATO phonetic alphabet.',
    items: [
      { id: 21, name: 'Alpha', description: 'NATO word for A.' },
      { id: 22, name: 'Bravo', description: 'NATO word for B.' },
    ],
  },
  {
    id: 3,
    name: 'Empty',
    description: 'A group with no items.',
    items: [],
  },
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

export const MockNestedDetailView = CustomElement.define(
  {
    name: 'mock-nested-detail-view',
    template: `
      <master-detail-view current-list.bind="context.currentItem.items"
                          master-component-list.bind="masters"
                          detail-component-list.bind="details"
                          master-size="180"
                          master-min="120"></master-detail-view>
    `,
    dependencies: [MasterDetailView],
  },
  class extends MockPane {
    masters: MasterDetailPaneOption[] = [{ label: 'Name', component: MockMasterNameView }];
    details: MasterDetailPaneOption[] = [
      { label: 'Description', component: MockDetailDescriptionView },
      { label: 'Full', component: MockDetailFullView },
    ];
  },
);

export const MockNestedSingleDetailView = CustomElement.define(
  {
    name: 'mock-nested-single-detail-view',
    template: `
      <master-detail-view current-list.bind="context.currentItem.items"
                          master-component-list.bind="masters"
                          detail-component-list.bind="details"
                          hide-single-tab-master.bind="true"
                          hide-single-tab-detail.bind="true"
                          master-size="180"
                          master-min="120"></master-detail-view>
    `,
    dependencies: [MasterDetailView],
  },
  class extends MockPane {
    masters: MasterDetailPaneOption[] = [{ label: 'Name', component: MockMasterNameView }];
    details: MasterDetailPaneOption[] = [{ label: 'Full', component: MockDetailFullView }];
  },
);
