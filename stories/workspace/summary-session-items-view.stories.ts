import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { SummarySessionItemsView } from '../../src/components/chat-session/summary-session/summary-session-items-view';
import { SummarySession } from '../../src/models/SummarySession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta: Meta<SummarySessionItemsView> = {
  title: 'MainComponents/SessionWorkspace/SummaryItemsView/SummaryItemsView',
  component: SummarySessionItemsView,
  parameters: {
    aurelia: {
      register: [
        UiSplitter,
        UiTabs,
        UiTab,
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<SummarySessionItemsView>;

/**
 * The summary session is built inside `render` so it never passes through
 * Storybook's JSON-serialized args.
 */
const withSession = (createSession: () => SummarySession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px">
        <summary-session-items-view summary-session.bind="summarySession" selected.bind="selected"></summary-session-items-view>
      </div>
      <p>Selected: \${selected ? selected.id : '(none)'}</p>
    `,
    props: { summarySession: createSession(), selected: null },
    register: [SummarySessionItemsView],
  });

export const Default: Story = {
  render: withSession(() => createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0].summarySession),
};

export const EmptySession: Story = {
  render: withSession(() => SummarySession.createEmptySummarySession()),
};

export const NoSession: Story = {
  render: withSession(() => null),
};

export const Scroll: Story = {
  render: withSession(() => createMockWorkbench_All().getWorkspaceById('scrolltest')!.chatSessions[0].summarySession),
};
