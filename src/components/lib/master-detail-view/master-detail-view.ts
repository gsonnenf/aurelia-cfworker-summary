import { bindable, BindingMode, CustomElement, watch } from 'aurelia';

export interface PaneOption {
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
  @bindable masterComponentList: PaneOption[] | null = [];
  @bindable detailComponentList: PaneOption[] | null = [];
  @bindable({ mode: BindingMode.twoWay }) masterTab: PaneOption | undefined;
  @bindable({ mode: BindingMode.twoWay }) detailTab: PaneOption | undefined;
  
  //Settings
  @bindable hideSingleTabMaster = false;
  @bindable hideSingleTabDetail = false;
  @bindable masterSize = 260;
  @bindable masterMin = 160;
  @bindable masterMax = 600;

  //Default Components
  private _defaultMasterOption?: PaneOption;
  private _defaultDetailOption?: PaneOption;

  get defaultMasterOption(): PaneOption {
    return this._defaultMasterOption ??= { label: '<Default Master View>', component: DefaultMasterView };
  }

  get defaultDetailOption(): PaneOption {
    return this._defaultDetailOption ??= { label: '<Default Detail View>', component: DefaultDetailView };
  }

  readonly context: MasterDetailContext = { currentList: null, currentItem: undefined };

  get masterTabs(): PaneOption[] {
    return this.masterComponentList?.length ? this.masterComponentList : [this.defaultMasterOption];
  }

  get detailTabs(): PaneOption[] {
    return this.detailComponentList?.length ? this.detailComponentList : [this.defaultDetailOption];
  }

  get masterComponent(): unknown {
    return this.masterComponentList?.length ? this.masterTab?.component : DefaultMasterView;
  }

  get detailComponent(): unknown {
    return this.detailComponentList?.length ? this.detailTab?.component : DefaultDetailView;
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
