import { SummaryItem } from '../models/SummaryItem';

export const SummaryItemMock: SummaryItem = 
  new SummaryItem('s1', 1,
    'Asks how to export a conversation as PDF; only Markdown export exists today.',
    'Is there any way to export a whole conversation as a PDF? I can see the Markdown '
    + 'export under the share menu, but our compliance team needs PDFs for the archive '
    + 'and I\'d rather not convert hundreds of files by hand every month.');


  // Dev hook: exposes mocks on the Storybook top frame as `Mock`, so the model
// can be inspected from the console without switching to the preview iframe.
const Mock: Record<string, unknown> = ((window.top ?? window) as unknown as
  { Mock?: Record<string, unknown> }).Mock ??= {};
Mock.SummaryItemMock = SummaryItemMock;
