import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { MasterDetailView } from '../../src/components/lib/master-detail-view/master-detail-view';
import { ChatSessionMaster } from '../../src/components/chat-session/chat-session-master';
import { JsonTextDetail } from '../../src/components/chat-session/json-text-detail';
import { ChatSession } from '../../src/models/ChatSession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta: Meta<MasterDetailView> = {
  title: 'MainComponents/SessionWorkspace/ChatSessionView/ChatSessionView',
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
      masters: [{ label: 'Chat', component: ChatSessionMaster }],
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
