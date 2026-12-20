import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { WorkspaceView } from '../../components/workspace-view';
import { Workspace } from '../../models/Workspace';
import { createMockWorkbench_All } from './mock/workbench-all.mock';
import { createMockWorkspace_ScrollTest } from './mock/workspace-scroll-test.mock';
import { IUiMessageDisplay } from '../../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../services/ui/ContextMenuPopover';

const meta: Meta<WorkspaceView> = {
  title: 'MainComponents/SessionWorkspace/WorkspaceView',
  component: WorkspaceView,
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

type Story = StoryObj<WorkspaceView>;

/**
 * The workspace is built inside `render` so it never passes through
 * Storybook's JSON-serialized args.
 */
const withWorkspace = (createWorkspace: () => Workspace): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 500px">
        <workspace-view workspace.bind="workspace" selected.bind="selected"></workspace-view>
      </div>
      <p>Selected: \${selected ? selected.label : '(none)'}</p>
    `,
    props: { workspace: createWorkspace(), selected: null },
    register: [WorkspaceView],
  });

export const Default: Story = {
  render: withWorkspace(() => createMockWorkbench_All().getWorkspaceById('default')!),
};

export const Single: Story = {
  render: withWorkspace(() => createMockWorkbench_All().getWorkspaceById('single')!),
};

export const Scroll: Story = {
  render: withWorkspace(createMockWorkspace_ScrollTest),
};

export const NullSummary: Story = {
  render: withWorkspace(() => createMockWorkbench_All().getWorkspaceById('nullSummary')!),
};

export const EmptyChat: Story = {
  render: withWorkspace(() => createMockWorkbench_All().getWorkspaceById('emptySession')!),
};

export const EmptyWorkspace: Story = {
  render: withWorkspace(() => createMockWorkbench_All().getWorkspaceById('emptyWorkspace')!),
};
