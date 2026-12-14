import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { SummaryInfoDetail } from '../components/summary-info-detail';
import { ChatSession } from '../models/ChatSession';
import { SummarySession } from '../models/SummarySession';
import { createSummaryListMocks } from './summary-list-view.mock';

const meta: Meta<SummaryInfoDetail> = {
  title: 'MasterDetailComponent/SummaryInfoDetail',
  component: SummaryInfoDetail,
};

export default meta;

type Story = StoryObj<SummaryInfoDetail>;

/**
 * Standalone: the component bound directly through its bindables. The chat is
 * built inside `render` so it never passes through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createChat: () => ChatSession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px; width: 400px; border: 1px solid #888">
        <summary-info-detail style="display: block; height: 100%"
                             chat.bind="chat"></summary-info-detail>
      </div>
      <div if.bind="chat">
        <p>Label: \${chat.label}</p>
        <template if.bind="chat.summarySession">
          <p style="white-space: pre-wrap">Overview: \${chat.summarySession.overview || '(none)'}</p>
          <p>Timestamp: \${chat.summarySession.timestamp.toLocaleString()}</p>
          <p>Tags: \${chat.summarySession.tags.join(', ') || '(none)'}</p>
        </template>
      </div>
    `,
    props: { chat: createChat() },
    register: [SummaryInfoDetail],
  });

export const Default: Story = {
  render: standalone(() => createSummaryListMocks()[0]?.ChatSession ?? null),
};

export const EmptySummary: Story = {
  render: standalone(() => {
    const summary = SummarySession.createEmptySummarySession();
    summary.ChatSession.summarySession = summary;
    return summary.ChatSession;
  }),
};

export const NoSummary: Story = {
  render: standalone(() => ChatSession.createEmptyChatSession()),
};

export const NoChat: Story = {
  render: standalone(() => null),
};
