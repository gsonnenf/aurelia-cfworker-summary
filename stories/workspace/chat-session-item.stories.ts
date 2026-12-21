import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { ChatSessionItem } from '../../src/components/chat-session/chat-items/chat-session-item';
import { JsonText } from '../../src/components/lib/json-text/json-text';
import { createMockWorkbench_All } from './mock/workbench-all.mock';

const meta: Meta<ChatSessionItem> = {
  title: 'MainComponents/SessionWorkspace/ChatSessionItemDetail/ChatSessionItem',
  component: ChatSessionItem,
};

export default meta;

type Story = StoryObj<ChatSessionItem>;

export const Basic: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <div style="display: flex; gap: 16px; align-items: flex-start">
          <div style="width: 400px; border: 1px solid #888; padding: 4px">
            <au-compose component.bind="itemComponent" model.bind="item"></au-compose>
          </div>
          <json-text style="flex: 1 1 auto; min-width: 0" item.bind="item"></json-text>
        </div>
      `,
      props: {
        item: createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0].chatItemList[0],
        itemComponent: ChatSessionItem,
      },
      register: [JsonText],
    }),
};
