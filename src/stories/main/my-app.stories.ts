import { Registration } from 'aurelia';
import { MyApp } from '../../my-app';
import { IUiMessageDisplay } from '../../contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from '../../services/ui/DisplayMessageSw';
import { IUiContextMenu } from '../../contracts/ui/IContextMenu';
import { ContextMenuPopover } from '../../services/ui/ContextMenuPopover';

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
