import { bindable, BindingMode, CustomElement, watch } from 'aurelia';

export interface MasterDetailPaneOption {
  label: string;
  component: unknown;
}

export interface MasterDetailContext {
  currentList: unknown[] | null;
  currentItem: unknown;
}

export class MasterDetailView {
  @bindable currentList: unknown[] | null = null;
  @bindable({ mode: BindingMode.twoWay }) currentItem: unknown;
  
  //Components
  @bindable masterComponentList: MasterDetailPaneOption[] | null = [];
  @bindable detailComponentList: MasterDetailPaneOption[] | null = [];
  @bindable({ mode: BindingMode.twoWay }) masterTab: MasterDetailPaneOption | undefined;
  @bindable({ mode: BindingMode.twoWay }) detailTab: MasterDetailPaneOption | undefined;
  
  //Settings
  @bindable hideSingleTabMaster = false;
  @bindable hideSingleTabDetail = false;
  /** Which pane the splitter sizes; the other pane fills the remaining width. */
  @bindable sizedPane: 'master' | 'detail' = 'master';
  @bindable masterSize = 260;
  @bindable masterMin = 160;
  @bindable masterMax = 600;

  readonly context: MasterDetailContext = { currentList: null, currentItem: undefined };

  get masterTabs(): MasterDetailPaneOption[] {
    return this.masterComponentList?.length ? this.masterComponentList : [defaultOptions.master];
  }
  get detailTabs(): MasterDetailPaneOption[] {
    return this.detailComponentList?.length ? this.detailComponentList : [defaultOptions.detail];
  }
  get masterComponent(): unknown {
    const tabs = this.masterTabs;
    return (this.masterTab && tabs.includes(this.masterTab) ? this.masterTab : tabs[0]).component;
  }
  get detailComponent(): unknown {
    const tabs = this.detailTabs;
    return (this.detailTab && tabs.includes(this.detailTab) ? this.detailTab : tabs[0]).component;
  }

  binding(): void {
    this.context.currentList = this.currentList;
    this.context.currentItem = this.currentItem;
  }

  currentListChanged(list: unknown[] | null): void {
    this.context.currentList = list;
  }

  currentItemChanged(item: unknown): void {
    this.context.currentItem = item;
  }

  @watch((view: MasterDetailView) => view.context.currentItem)
  contextItemChanged(item: unknown): void {
    this.currentItem = item;
  }
}

/****************************************************************************
 *                              Default views                               *
 ***************************************************************************/

const DefaultMasterView = CustomElement.define(
  {
    name: 'default-master-view',
    template: `
      <div class="md-default-empty" if.bind="!context.currentList?.length">No list selected</div>
      <div class="md-default-list" else>
        <div class="md-default-row"
             repeat.for="item of context.currentList"
             selected.class="item === context.currentItem"
             click.trigger="context.currentItem = item">Item \${$index}</div>
      </div>
    `,
  },
  class {
    context!: MasterDetailContext;

    activate(context: MasterDetailContext): void {
      this.context = context;
    }
  },
);

const DefaultDetailView = CustomElement.define(
  {
    name: 'default-detail-view',
    template: `
      <div class="md-default-empty" if.bind="context.currentItem === undefined || context.currentItem === null">No item selected</div>
      <div class="md-default-detail" else>Item \${context.currentList?.indexOf(context.currentItem)}</div>
    `,
  },
  class {
    context!: MasterDetailContext;

    activate(context: MasterDetailContext): void {
      this.context = context;
    }
  },
);

const defaultOptions: { master: MasterDetailPaneOption; detail: MasterDetailPaneOption } = {
  master: { label: '<Default Master View>', component: DefaultMasterView },
  detail: { label: '<Default Detail View>', component: DefaultDetailView },
};
