import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { ChatSessionInfoDetail } from '../../src/components/chat-session/chat-session-info-detail';
import { ChatSession } from '../../src/models/ChatSession';
import { createMockWorkbench_All } from './mock/workbench-all.mock';

const meta: Meta<ChatSessionInfoDetail> = {
  title: 'MainComponents/SessionWorkspace/ChatSessionInfoDetail/ChatSessionInfoDetail',
  component: ChatSessionInfoDetail,
};

export default meta;

type Story = StoryObj<ChatSessionInfoDetail>;

/**
 * Standalone: the component bound directly through its bindables. The chat
 * session is built inside `render` so it never passes through Storybook's args,
 * which are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createChatSession: () => ChatSession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px; width: 400px; border: 1px solid #888">
        <chat-session-info-detail style="display: block; height: 100%"
                             chat-session.bind="chatSession"></chat-session-info-detail>
      </div>
      <div if.bind="chatSession">
        <p>Label: \${chatSession.label}</p>
        <template if.bind="chatSession.summarySession">
          <p style="white-space: pre-wrap">Description: \${chatSession.summarySession.summaryDescription || '(none)'}</p>
          <p>Tags: \${chatSession.summarySession.tags.join(', ') || '(none)'}</p>
        </template>
      </div>
    `,
    props: { chatSession: createChatSession() },
    register: [ChatSessionInfoDetail],
  });

export const Default: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0]),
};

export const NullSummary: Story = {
  render: standalone(() => createMockWorkbench_All().getWorkspaceById('nullSummary')!.chatSessions[0]),
};

export const NoChat: Story = {
  render: standalone(() => null),
};
