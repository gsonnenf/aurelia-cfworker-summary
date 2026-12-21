import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { SortableListRow } from '../../src/components/lib/sortable-list/sortable-list-row';
import { JsonText } from '../../src/components/lib/json-text/json-text';
import { createMockExampleItems, MockEditableLabelView, MockTextView } from './mock/sortable-list.mock';

const meta: Meta<SortableListRow> = {
  title: 'GeneralComponents/SortableList/SortableListRow',
  component: SortableListRow,
};

export default meta;

type Story = StoryObj<SortableListRow>;

export const Basic: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <sortable-list-row item.bind="item"
                           item-component.bind="itemComponent"
                           can-move-up.bind="true"
                           can-move-down.bind="true"></sortable-list-row>
      `,
      props: { item: 'Hello from the injected component', itemComponent: MockTextView },
      register: [SortableListRow],
    }),
};

export const Binding: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <sortable-list-row item.bind="item"
                           item-component.bind="itemComponent"
                           can-move-up.bind="true"
                           can-move-down.bind="true"></sortable-list-row>
        <button click.trigger="item = items[0]">Load item 0</button>
        <button click.trigger="item = items[1]">Load item 1</button>
        <json-text item.bind="item"></json-text>
      `,
      props: { items: createMockExampleItems(), item: null, itemComponent: MockEditableLabelView },
      register: [SortableListRow, JsonText],
    }),
};
