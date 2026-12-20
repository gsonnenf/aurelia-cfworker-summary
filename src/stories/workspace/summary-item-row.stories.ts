import type { Meta, StoryObj } from '@aurelia/storybook';
import { SummaryItemRow } from '../../components/summary-item-row';
import { createMockWorkbench_All } from './mock/workbench-all.mock';

const meta: Meta<SummaryItemRow> = {
  title: 'MainComponents/SessionWorkspace/SummaryItemView/SummaryItemRow',
  component: SummaryItemRow,
};

export default meta;

type Story = StoryObj<SummaryItemRow>;

export const Default: Story = {
  args: {
    summaryItem: createMockWorkbench_All().getWorkspaceById('default')!.chatSessions[0].summarySession!.summaries[0],
  },
};