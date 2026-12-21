import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { ChatSessionMaster } from '../../src/components/chat-session/chat-session-master';
import { ChatSession } from '../../src/models/ChatSession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta: Meta<ChatSessionMaster> = {
  title: 'MainComponents/SessionWorkspace/ChatSessionView/ChatSessionMaster',
  component: ChatSessionMaster,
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

type Story = StoryObj<ChatSessionMaster>;

/**
 * Standalone: the component bound directly through its bindables. Sessions are
 * built inside `render` so they never pass through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createSessions: () => ChatSession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 400px; width: 300px; border: 1px solid #888">
        <chat-session-master style="display: block; height: 100%"
                             chat-sessions.bind="chatSessions"
                             selected.bind="selected"></chat-session-master>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: { chatSessions: createSessions(), selected: null },
    register: [ChatSessionMaster],
  });

export const Default: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('default')!.chatSessions),
};

export const Single: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('single')!.chatSessions),
};

export const Scroll: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('scrolltest')!.chatSessions),
};

export const EmptyChatSession: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('emptySession')!.chatSessions),
};

export const EmptyWorkspace: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('emptyWorkspace')!.chatSessions),
};
