import type { Meta, StoryObj } from '@aurelia/storybook';
import { SummaryItemRow } from '../components/summary-item-row';
import { SummaryItemMock } from './summary-item-row.mock'

const meta: Meta<SummaryItemRow> = {
  title: 'Components/SummaryItemRow',
  component: SummaryItemRow,
};

export default meta;

type Story = StoryObj<SummaryItemRow>;

export const Default: Story = {
  args: {
    summary: SummaryItemMock,
  },
};

export const Test: Story = {
  args: {
    summary: {
      "__isClassInstance__": true,
      "__className__": "SummaryItem",
      "id": "s1",
      "order": 1,
      "messageContent": "Test messsage",
      "summaryContent": "User asked about summary"
    }
  }
};