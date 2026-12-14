import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter } from '@aurelia-ui-toolkits/headless';
import { SummaryListView } from '../components/old/summary-list-view';
import { SummarySession } from '../models/SummarySession';
import {
  createSummaryListMocks,
  createSummaryListReorderMocks,
  createSummaryListScrollTestMocks,
} from './summary-list-view.mock';
import { IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../services/ui/ContextMenuPopover';


const meta: Meta<SummaryListView> = {
  title: 'Components/SummaryListView',
  component: SummaryListView,
  parameters: {
    aurelia: {
      register: [
        UiSplitter,
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<SummaryListView>;

/**
 * Builds the lists inside `render` so they never pass through Storybook's
 * args. Aurelia attaches circular `$observers` to bound objects, and
 * Storybook JSON-serializes args on hot reload, which throws on the cycle.
 */
const withLists = (createLists: () => SummarySession[]): Story['render'] => () =>
  defineAureliaStory({
    template: '<summary-list-view lists.bind="lists"></summary-list-view>',
    props: { lists: createLists() },
    register: [SummaryListView],
  });

export const Default: Story = {
  render: withLists(createSummaryListMocks),
};

export const Empty: Story = {
  args: {
    lists: [],
  },
};

export const ScrollTest: Story = {
  render: withLists(createSummaryListScrollTestMocks),
};

export const ReorderTest: Story = {
  render: withLists(createSummaryListReorderMocks),
};
