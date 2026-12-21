import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { Registration } from 'aurelia';
import { DialogConfigurationStandard } from '@aurelia/dialog';
import {
  UiCheckbox,
  UiChip,
  UiDatepicker,
  UiDatepickerDialog,
  UiButton,
  UiIconButton,
  UiInputmaskCustomAttribute,
  UiList,
  UiListItem,
  UiMenu,
  UiPopup,
  UiSegment,
  UiSelect,
  UiSegmentedControl,
  UiSlider,
} from '@aurelia-ui-toolkits/headless';
import { SortableList } from '../../src/components/lib/sortable-list/sortable-list';
import { JsonText } from '../../src/components/lib/json-text/json-text';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';
import {
  createMockExampleItems,
  createMockNumberedItems,
  createMockRecords,
  createNewMockExampleItem,
  createNewMockRecord,
  MockEditableLabelView,
  MockTextView,
} from './mock/sortable-list.mock';
import { MockRecordView } from './mock/mock-record-view';
import { EnhanceUiButton } from '../../src/services/ui/aurelia-headless/enhance-ui-button';
import '../../src/services/ui/aurelia-headless/headless-tokens.css';
import '../../src/services/ui/aurelia-headless/ui-segmented-control.css';
import '../../src/services/ui/aurelia-headless/ui-chip.css';
import '../../src/services/ui/aurelia-headless/ui-dialog.css';
import '../../src/services/ui/aurelia-headless/ui-datepicker.css';
import '../../src/services/ui/aurelia-headless/ui-select.css';
import '../../src/services/ui/aurelia-headless/ui-popup.css';
import '../../src/services/ui/aurelia-headless/ui-menu.css';
import '../../src/services/ui/aurelia-headless/ui-list.css';
import '../../src/services/ui/aurelia-headless/ui-button.css';
import '../../src/services/ui/aurelia-headless/ui-slider.css';

const meta: Meta<SortableList> = {
  title: 'GeneralComponents/SortableList/SortableList',
  component: SortableList,
  parameters: {
    aurelia: {
      register: [
        DialogConfigurationStandard,
        UiInputmaskCustomAttribute,
        UiSegmentedControl,
        UiSegment,
        UiSlider,
        UiDatepicker,
        UiDatepickerDialog,
        UiSelect,
        UiMenu,
        UiPopup,
        UiList,
        UiListItem,
        UiButton,
        UiIconButton,
        EnhanceUiButton,
        UiCheckbox,
        UiChip,
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<SortableList>;

const withItemComponent = (
  itemComponent: unknown,
  createItem?: (index: number) => unknown,
  createItems: () => unknown[] = createMockExampleItems,
  flags = '',
): Story['render'] => () =>
    defineAureliaStory({
      template: `
        <div style="display: flex; gap: 16px; height: 400px">
          <div style="width: 400px">
            <sortable-list items.bind="mockExampleItems"
                           item-component.bind="itemComponent"
                           selected-item.bind="selectedItem"
                           create-item.bind="createItem"
                           ${flags}></sortable-list>
          </div>
          <json-text item.bind="mockExampleItems"></json-text>
          <json-text item.bind="selectedItem"></json-text>
        </div>
      `,
      props: { mockExampleItems: createItems(), itemComponent, createItem, selectedItem: null },
      register: [SortableList, JsonText],
    });

export const Basic: Story = {
  render: withItemComponent(MockTextView),
};

export const ScrollAnchor: Story = {
  render: withItemComponent(MockTextView, undefined, createMockNumberedItems),
};

export const EditableLabel: Story = {
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem),
};

export const HeadlessComponents: Story = {
  render: withItemComponent(MockRecordView, createNewMockRecord, createMockRecords),
};

export const NoSort: Story = {
  name: 'No Sort',
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem, createMockExampleItems, 'disable-sort'),
};

export const HideSort: Story = {
  name: 'Hide Sort',
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem, createMockExampleItems, 'hide-sort'),
};

export const NoAdd: Story = {
  name: 'No Add',
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem, createMockExampleItems, 'disable-add'),
};

export const NoDelete: Story = {
  name: 'No Delete',
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem, createMockExampleItems, 'disable-delete'),
};

export const HideCrud: Story = {
  name: 'Hide Crud',
  render: withItemComponent(MockEditableLabelView, createNewMockExampleItem, createMockExampleItems, 'hide-crud-ui'),
};
