import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { SummarySessionItem } from '../../src/components/chat-session/summary-session/summary-session-item';
import { SummaryItem } from '../../src/models/SummaryItem';
import { createMockWorkbench_All } from './mock/workbench-all.mock';

const meta: Meta<SummarySessionItem> = {
  title: 'MainComponents/SessionWorkspace/SummaryItemsView/SummaryItem',
  component: SummarySessionItem,
};

export default meta;

type Story = StoryObj<SummarySessionItem>;

export const Basic: Story = {
  render: () =>
    defineAureliaStory({
      template: `<au-compose component.bind="itemComponent" model.bind="item"></au-compose>`,
      props: {
        item: createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0].summarySession!.summaries[0],
        itemComponent: SummarySessionItem,
      },
    }),
};

export const NullSummaryContent: Story = {
  name: 'Null Summary Content',
  render: () =>
    defineAureliaStory({
      template: `<au-compose component.bind="itemComponent" model.bind="item"></au-compose>`,
      props: {
        item: new SummaryItem('null-content', 0, null as unknown as string),
        itemComponent: SummarySessionItem,
      },
    }),
};

export const EmptySummaryContent: Story = {
  name: 'Empty Summary Content',
  render: () =>
    defineAureliaStory({
      template: `<au-compose component.bind="itemComponent" model.bind="item"></au-compose>`,
      props: {
        item: new SummaryItem('empty-content', 0, ''),
        itemComponent: SummarySessionItem,
      },
    }),
};

export const Null: Story = {
  name: 'Null Summary Item',
  render: () =>
    defineAureliaStory({
      template: `<au-compose component.bind="itemComponent" model.bind="item"></au-compose>`,
      props: { item: null, itemComponent: SummarySessionItem },
    }),
};
