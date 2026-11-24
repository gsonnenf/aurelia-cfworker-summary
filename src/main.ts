import Aurelia, { Registration } from 'aurelia';
import { AureliaHeadlessConfiguration } from '@aurelia-ui-toolkits/headless';
import { MyApp } from './my-app';
import { IUiMessageDisplay } from './contracts/ui/IDisplayMessage';
import { DisplayMessageSw } from './services/ui/DisplayMessageSw';
import { IUiContextMenu } from './contracts/ui/IContextMenu';
import { ContextMenuPopover } from './services/ui/ContextMenuPopover';

Aurelia
  .register(AureliaHeadlessConfiguration)
  .register(Registration.singleton(IUiMessageDisplay, DisplayMessageSw))
  .register(Registration.singleton(IUiContextMenu, ContextMenuPopover))
  .app(MyApp)
  .start();
