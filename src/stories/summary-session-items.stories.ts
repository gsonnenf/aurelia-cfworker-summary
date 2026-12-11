import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { SummarySessionItems } from '../components/summary-session-items';
import { SummarySession } from '../models/SummarySession';
import {
  createSummaryListMocks,
  createSummaryListScrollTestMocks,
} from './summary-list-view.mock';
import { IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../services/ui/ContextMenuPopover';

const meta: Meta<SummarySessionItems> = {
  title: 'MasterDetailComponent/SummarySessionItems',
  component: SummarySessionItems,
  parameters: {
    aurelia: {
      register: [
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<SummarySessionItems>;

/**
 * Standalone: the component bound directly through its bindables. The list is
 * built inside `render` so it never passes through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createList: () => SummarySession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px; width: 600px; border: 1px solid #888">
        <summary-session-items style="display: block; height: 100%"
                               list.bind="list"
                               selected-items.bind="selectedItems"></summary-session-items>
      </div>
      <p>Selected items: \${selectedItems.length}</p>
    `,
    props: { list: createList(), selectedItems: [] },
    register: [SummarySessionItems],
  });

export const Default: Story = {
  render: standalone(() => createSummaryListMocks()[0] ?? null),
};

export const EmptyList: Story = {
  render: standalone(() => {
    const list = SummarySession.createEmptySummarySession();
    list.label = 'Empty list';
    return list;
  }),
};

export const NoList: Story = {
  render: standalone(() => null),
};

export const ScrollTest: Story = {
  render: standalone(() => {
    const lists = createSummaryListScrollTestMocks();
    return lists.reduce<SummarySession | null>(
      (longest, list) => (!longest || list.summaries.length > longest.summaries.length ? list : longest),
      null,
    );
  }),
};
