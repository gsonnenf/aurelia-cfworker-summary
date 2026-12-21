import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { ChatSessionItemsDetail } from '../../src/components/chat-session/chat-items/chat-session-items-detail';
import { JsonText } from '../../src/components/lib/json-text/json-text';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta: Meta<ChatSessionItemsDetail> = {
  title: 'MainComponents/SessionWorkspace/ChatSessionItemDetail/ChatSessionItemsDetail',
  component: ChatSessionItemsDetail,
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

type Story = StoryObj<ChatSessionItemsDetail>;

export const Basic: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <div style="display: flex; gap: 16px; align-items: flex-start">
          <div style="flex: 0 0 auto; height: 500px; width: 600px; border: 1px solid #888">
            <chat-session-items-detail style="display: block; height: 100%"
                                       chat-session.bind="chatSession"
                                       selected-item.bind="selectedItem"></chat-session-items-detail>
          </div>
          <json-text style="flex: 1 1 auto; min-width: 0" if.bind="selectedItem" item.bind="selectedItem"></json-text>
          <div style="flex: 1 1 auto; color: #888; font-style: italic" else>Nothing selected.</div>
        </div>
      `,
      props: {
        chatSession: createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0],
        selectedItem: null,
      },
      register: [ChatSessionItemsDetail, JsonText],
    }),
};
