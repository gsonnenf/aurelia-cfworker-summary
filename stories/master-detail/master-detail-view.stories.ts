import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { UiSplitter, UiTab, UiTabs } from '@aurelia-ui-toolkits/headless';
import { MasterDetailView, type MasterDetailPaneOption } from '../../src/components/lib/master-detail-view/master-detail-view';
import {
  createMockGroups,
  createMockItems,
  MockDetailDescriptionView,
  MockDetailFullView,
  MockMasterNameIdView,
  MockMasterNameView,
  MockNestedDetailView,
  MockNestedSingleDetailView,
} from './mock/master-detail-view.mock';

const meta: Meta<MasterDetailView> = {
  title: 'GeneralComponents/MasterDetailView',
  component: MasterDetailView,
  parameters: {
    aurelia: {
      register: [UiSplitter, UiTabs, UiTab],
    },
  },
};

export default meta;

type Story = StoryObj<MasterDetailView>;

/**
 * No master or detail component selected: two empty panes with the splitter
 * between them. The button assigns a list of 5 empty objects.
 */
export const EmptyPanes: StoryObj<{ items: unknown[] | null; hideMaster: boolean; hideDetail: boolean }> = {
  render: () => ({
    template: `
      <div style="height: 400px">
        <master-detail-view current-list.bind="items"
                            hide-single-tab-master.bind="hideMaster"
                            hide-single-tab-detail.bind="hideDetail"></master-detail-view>
      </div>
      <p>
        <button click.trigger="items = [{}, {}, {}, {}, {}]">Assign 5 items</button>
        <button click.trigger="hideMaster = !hideMaster">Hide single master tab: \${hideMaster ? 'On' : 'Off'}</button>
        <button click.trigger="hideDetail = !hideDetail">Hide single detail tab: \${hideDetail ? 'On' : 'Off'}</button>
      </p>
    `,
  }),
  args: {
    items: null,
    hideMaster: false,
    hideDetail: false,
  },
};

/**
 * Builds the items and pane options inside `render` so they never pass
 * through Storybook's args, which are JSON-serialized on hot reload.
 */
const withPanes = (createMasters: () => MasterDetailPaneOption[], createDetails: () => MasterDetailPaneOption[]): Story['render'] => () =>
  defineAureliaStory({
    template: `
      <div style="height: 400px">
        <master-detail-view master-component-list.bind="masters"
                            detail-component-list.bind="details"
                            current-list.bind="items"></master-detail-view>
      </div>
    `,
    props: { masters: createMasters(), details: createDetails(), items: createMockItems() },
    register: [MasterDetailView],
  });

/**
 * One mock component per pane: names in the master, the description in the
 * detail.
 */
export const SingleComponent: Story = {
  render: withPanes(
    () => [{ label: 'Name', component: MockMasterNameView }],
    () => [{ label: 'Description', component: MockDetailDescriptionView }],
  ),
};

/**
 * Every mock component, one tab each.
 */
export const AllComponents: Story = {
  render: withPanes(
    () => [
      { label: 'Name', component: MockMasterNameView },
      { label: 'Name and Id', component: MockMasterNameIdView },
    ],
    () => [
      { label: 'Description', component: MockDetailDescriptionView },
      { label: 'Full', component: MockDetailFullView },
    ],
  ),
};

/**
 * Groups in the outer master. The outer detail is a pane that hosts a second
 * master-detail-view over the selected group's items, giving three panes.
 *
 * Known gap: pick an inner item, then another group. The inner selection is
 * not cleared, so the inner detail can still show an item from the old group.
 */
export const Nested: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <div style="height: 400px">
          <master-detail-view master-component-list.bind="masters"
                              detail-component-list.bind="details"
                              current-list.bind="groups"></master-detail-view>
        </div>
      `,
      props: {
        masters: [{ label: 'Group', component: MockMasterNameView }],
        details: [
          { label: 'Items', component: MockNestedDetailView },
          { label: 'About', component: MockDetailDescriptionView },
        ],
        groups: createMockGroups(),
      },
      register: [MasterDetailView],
    }),
};

/**
 * Same as Nested, but the inner master-detail-view has one component per pane
 * and hides both tab rows.
 */
export const NestedSingleTab: Story = {
  render: () =>
    defineAureliaStory({
      template: `
        <div style="height: 400px">
          <master-detail-view master-component-list.bind="masters"
                              detail-component-list.bind="details"
                              current-list.bind="groups"></master-detail-view>
        </div>
      `,
      props: {
        masters: [{ label: 'Group', component: MockMasterNameView }],
        details: [
          { label: 'Items', component: MockNestedSingleDetailView },
          { label: 'About', component: MockDetailDescriptionView },
        ],
        groups: createMockGroups(),
      },
      register: [MasterDetailView],
    }),
};
