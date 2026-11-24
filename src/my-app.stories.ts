import { Registration } from 'aurelia';
import { MyApp } from './my-app';
import { IUiMessageDisplay } from './contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from './services/ui/DisplayMessageSw';
import { IUiContextMenu } from './contracts/ui/IContextMenu';
import { ContextMenuPopover } from './services/ui/ContextMenuPopover';

const meta = {
  title: 'Example/MyApp',
  component: MyApp,
  render: () => ({
    template: `<my-app message.bind="message"></my-app>`,
  }),
  parameters: {
    aurelia: {
      register: [
        Registration.singleton(IUiMessageDisplay, DisplayMessageSw),
        Registration.singleton(IUiContextMenu, ContextMenuPopover),
      ],
    },
  },
  argTypes: {
    message: { control: 'text' }
  }
};

export default meta;

export const Default = {
  args: {
    message: 'Hello from Storybook!'
  }
};

export const CustomMessage = {
  args: {
    message: 'This is a custom message for testing'
  }
};

export const WelcomeMessage = {
  args: {
    message: 'Welcome to your Aurelia 2 + Storybook setup!'
  }
};

export const NoArgs = {
  render: () => ({
    template: `<my-app></my-app>`
  })
};

 
