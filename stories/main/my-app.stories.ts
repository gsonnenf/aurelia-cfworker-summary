import { Registration } from 'aurelia';
import { MyApp } from '../../src/my-app';
import { IUiMessageDisplay } from '../../src/contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../src/services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../src/contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../src/services/ui/ContextMenuPopover';

const meta = {
  title: 'Main/MyApp',
  component: MyApp,
  render: () => ({
    template: `<my-app></my-app>`,
  }),
  parameters: {
    aurelia: {
      register: [
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
};

export default meta;

export const Default = {};
