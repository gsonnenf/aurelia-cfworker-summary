import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { SummarySessionMaster } from '../components/summary-session-master';
import { ChatSession } from '../models/ChatSession';
import {
  createSummarizerChatMock,
  createLayoutChatMock,
  createEmptyChatMock,
  createCachingChatMock,
  createChatSessionScrollTestMocks,
} from './chat-session.mock';
import { IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../services/ui/ContextMenuPopover';

const meta: Meta<SummarySessionMaster> = {
  title: 'MasterDetailComponent/SummarySessionMaster',
  component: SummarySessionMaster,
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

type Story = StoryObj<SummarySessionMaster>;

/**
 * Standalone: the component bound directly through its bindables. Sessions are
 * built inside `render` so they never pass through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createSessions: () => ChatSession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 400px; width: 300px; border: 1px solid #888">
        <summary-session-master style="display: block; height: 100%"
                                chat-sessions.bind="chatSessions"
                                selected.bind="selected"></summary-session-master>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: { chatSessions: createSessions(), selected: null },
    register: [SummarySessionMaster],
  });

export const Default: Story = {
  render: standalone(() => [
    createSummarizerChatMock(),
    createLayoutChatMock(),
    createEmptyChatMock(),
    createCachingChatMock(),
  ]),
};

export const Empty: Story = {
  render: standalone(() => []),
};

export const ScrollTest: Story = {
  render: standalone(createChatSessionScrollTestMocks),
};
