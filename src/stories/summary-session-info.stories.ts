import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { SummarySessionInfo } from '../components/summary-session-info';
import { SummarySession } from '../models/SummarySession';
import { createSummaryListMocks } from './summary-list-view.mock';

const meta: Meta<SummarySessionInfo> = {
  title: 'MasterDetailComponent/SummarySessionInfo',
  component: SummarySessionInfo,
};

export default meta;

type Story = StoryObj<SummarySessionInfo>;

/**
 * Standalone: the component bound directly through its bindables. The list is
 * built inside `render` so it never passes through Storybook's args, which
 * are JSON-serialized on hot reload and throw on Aurelia's circular observers.
 */
const standalone = (createList: () => SummarySession | null): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px; width: 400px; border: 1px solid #888">
        <summary-session-info style="display: block; height: 100%"
                              list.bind="list"></summary-session-info>
      </div>
      <div if.bind="list">
        <p>Label: \${list.label}</p>
        <p style="white-space: pre-wrap">Overview: \${list.overview || '(none)'}</p>
        <p>Timestamp: \${list.timestamp.toLocaleString()}</p>
        <p>Tags: \${list.tags.join(', ') || '(none)'}</p>
      </div>
    `,
    props: { list: createList() },
    register: [SummarySessionInfo],
  });

export const Default: Story = {
  render: standalone(() => createSummaryListMocks()[0] ?? null),
};

export const EmptyList: Story = {
  render: standalone(() => SummarySession.createEmptySummarySession()),
};

export const NoList: Story = {
  render: standalone(() => null),
};
