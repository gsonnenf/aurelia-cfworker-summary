import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { MasterDetailView } from '../../components/lib/master-detail-view/master-detail-view';
import { SummarySessionMaster } from '../../components/summary-session-master';
import { JsonTextDetail } from '../../components/json-text-detail';
import { ChatSession } from '../../models/ChatSession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../services/ui/ContextMenuPopover';

const meta: Meta<MasterDetailView> = {
  title: 'MainComponents/SessionWorkspace/SummarySessionView/SummarySessionView',
  component: MasterDetailView,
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

type Story = StoryObj<MasterDetailView>;

const withSessions = (createSessions: () => ChatSession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px">
        <master-detail-view master-component-list.bind="masters"
                            detail-component-list.bind="details"
                            current-list.bind="sessions"
                            current-item.bind="selected"></master-detail-view>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: {
      masters: [{ label: 'Summary', component: SummarySessionMaster }],
      details: [{ label: 'JSON', component: JsonTextDetail }],
      sessions: createSessions(),
      selected: null,
    },
    register: [MasterDetailView],
  });

export const Default: Story = {
  render: withSessions(() => createMockWorkbench_All().getWorkspaceById('default')!.chatSessions),
};

export const Single: Story = {
  render: withSessions(() => createMockWorkbench_All().getWorkspaceById('single')!.chatSessions),
};

export const Scroll: Story = {
  render: withSessions(() => createMockWorkbench_All().getWorkspaceById('scrolltest')!.chatSessions),
};

export const EmptyChatSession: Story = {
  render: withSessions(() => createMockWorkbench_All().getWorkspaceById('emptySession')!.chatSessions),
};

export const EmptyWorkspace: Story = {
  render: withSessions(() => createMockWorkbench_All().getWorkspaceById('emptyWorkspace')!.chatSessions),
};
