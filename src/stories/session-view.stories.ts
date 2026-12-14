import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { SessionView } from '../components/session-view';
import { ChatSession } from '../models/ChatSession';
import {
  createSummaryListMocks,
  createSummaryListScrollTestMocks,
  toChatSessions,
} from './summary-list-view.mock';
import { IUiMessageDisplay } from '../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../services/ui/ContextMenuPopover';

const meta: Meta<SessionView> = {
  title: 'SessionComponents/SessionView',
  component: SessionView,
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

type Story = StoryObj<SessionView>;

/**
 * Sessions are built inside `render` so they never pass through Storybook's
 * JSON-serialized args.
 */
const withSessions = (createSessions: () => ChatSession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px">
        <session-view sessions.bind="sessions" selected.bind="selected"></session-view>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: { sessions: createSessions(), selected: null },
    register: [SessionView],
  });

export const Default: Story = {
  render: withSessions(() => toChatSessions(createSummaryListMocks())),
};

export const Empty: Story = {
  render: withSessions(() => []),
};

export const ScrollTest: Story = {
  render: withSessions(() => toChatSessions(createSummaryListScrollTestMocks())),
};
