import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { UiSplitter } from '@aurelia-ui-toolkits/headless';
import { ChatSessionView } from '../components/chat-session-view';
import {
  createSummarizerChatMock,
  createLayoutChatMock,
  createEmptyChatMock,
  createCachingChatMock,
} from './chat-session.mock';

const meta: Meta<ChatSessionView> = {
  title: 'Components/ChatSessionView',
  component: ChatSessionView,
  parameters: {
    aurelia: {
      register: [UiSplitter],
    },
  },
};

export default meta;

type Story = StoryObj<ChatSessionView>;

export const Default: Story = {
  render: () =>
    defineAureliaStory({
      template: '<chat-session-view sessions.bind="sessions"></chat-session-view>',
      props: {
        sessions: [
          createSummarizerChatMock(),
          createLayoutChatMock(),
          createEmptyChatMock(),
          createCachingChatMock(),
        ],
      },
      register: [ChatSessionView],
    }),
};
