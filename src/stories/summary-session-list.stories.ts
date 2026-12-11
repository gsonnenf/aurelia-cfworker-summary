import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { SummarySessionList } from '../components/summary-session-list';
import { SummarySession } from '../models/SummarySession';
import {
  createSummaryListMocks,
  createSummaryListScrollTestMocks,
} from './summary-list-view.mock';
import { IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../services/ui/ContextMenuPopover';

const meta: Meta<SummarySessionList> = {
  title: 'MasterDetailComponent/SummarySessionList',
  component: SummarySessionList,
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

type Story = StoryObj<SummarySessionList>;

/**
 * Standalone: the component bound directly through its bindables. Lists are
 * built inside `render` so they never pass through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createLists: () => SummarySession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 400px; width: 300px; border: 1px solid #888">
        <summary-session-list style="display: block; height: 100%"
                              lists.bind="lists"
                              selected.bind="selected"></summary-session-list>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: { lists: createLists(), selected: null },
    register: [SummarySessionList],
  });

export const Default: Story = {
  render: standalone(createSummaryListMocks),
};

export const Empty: Story = {
  render: standalone(() => []),
};

export const ScrollTest: Story = {
  render: standalone(createSummaryListScrollTestMocks),
};
