import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { MasterDetailView } from '../components/lib/master-detail-view/master-detail-view';
import { SummarySessionMaster } from '../components/summary-session-master';
import { SummaryInfoDetail } from '../components/summary-info-detail';
import { SummaryItemMaster } from '../components/summary-item-master';
import { ChatSession } from '../models/ChatSession';
import { ChatSessionMaster } from '../components/chat-session-master';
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

const meta: Meta<MasterDetailView> = {
  title: 'MasterDetailComponent/SummarySessionMasterDetail',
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

/**
 * Session list in the master pane; items and info as detail tabs. Built
 * inside `render` so nothing passes through Storybook's JSON-serialized args.
 */
const withSessions = (createLists: () => ChatSession[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px">
        <master-detail-view master-component-list.bind="masters"
                            detail-component-list.bind="details"
                            current-list.bind="lists"></master-detail-view>
      </div>
    `,
    props: {
      masters: [
        { label: 'Summary', component: SummarySessionMaster },
        { label: 'Chat', component: ChatSessionMaster },
      ],
      details: [
        { label: 'Info', component: SummaryInfoDetail },
        { label: 'Items', component: SummaryItemMaster },
      ],
      lists: createLists(),
    },
    register: [MasterDetailView],
  });

export const Default: Story = {
  render: withSessions(() => [
    createSummarizerChatMock(),
    createLayoutChatMock(),
    createEmptyChatMock(),
    createCachingChatMock(),
  ]),
};

export const Empty: Story = {
  render: withSessions(() => []),
};

export const ScrollTest: Story = {
  render: withSessions(createChatSessionScrollTestMocks),
};