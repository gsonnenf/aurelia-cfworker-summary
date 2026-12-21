import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { SummarySessionItemsMaster } from '../../src/components/chat-session/summary-session/summary-session-items-master';
import { SummarySession } from '../../src/models/SummarySession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta: Meta<SummarySessionItemsMaster> = {
  title: 'MainComponents/SessionWorkspace/SummaryItemsView/SummaryItemsMaster',
  component: SummarySessionItemsMaster,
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

type Story = StoryObj<SummarySessionItemsMaster>;

/**
 * The summary session is built inside `render` so it never passes through
 * Storybook's args, which are JSON-serialized on hot reload and throw on
 * Aurelia's circular observers.
 */
const standalone = (createSummarySession: () => SummarySession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px; width: 600px; border: 1px solid #888">
        <summary-session-items-master style="display: block; height: 100%"
                                      summary-session.bind="summarySession"
                                      selected-items.bind="selectedItems"></summary-session-items-master>
      </div>
      <p>Selected items: \${selectedItems.length}</p>
    `,
    props: { summarySession: createSummarySession(), selectedItems: [] },
    register: [SummarySessionItemsMaster],
  });

export const Default: Story = {
  render: standalone(() =>
    createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0].summarySession),
};

export const Scroll: Story = {
  render: standalone(() =>
    createMockWorkbench_All().getWorkspaceById('scrolltest')!.chatSessions[0].summarySession),
};

export const EmptyWorkspace: Story = {
  render: standalone(() =>
    createMockWorkbench_All().getWorkspaceById('emptyWorkspace')!.chatSessions[0]?.summarySession ?? null),
};

export const EmptySession: Story = {
  render: standalone(() =>
    createMockWorkbench_All().getWorkspaceById('emptySession')!.chatSessions[0].summarySession),
};
