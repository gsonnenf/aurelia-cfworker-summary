import { templateCompilerHooks } from 'aurelia';

/**
 * Copy of @aurelia-ui-toolkits/headless's EnhanceUiButton, which the package
 * registers inside AureliaHeadlessConfiguration but does not export. Stories
 * register headless resources one by one, so they need this to turn
 * `<button ui-button>` and `<button ui-icon-button>` (as used inside
 * ui-datepicker-dialog) into the button components.
 */
@templateCompilerHooks
export class EnhanceUiButton {
  compiling(template: HTMLElement | HTMLTemplateElement) {
    template.innerHTML = template.innerHTML
      .replace(/<ui-icon-button>/g, '<button as-element="ui-icon-button">')
      .replace(/<ui-icon-button /g, '<button as-element="ui-icon-button" ')
      .replace(/<\/ui-icon-button>/g, '</button>')
      .replace(/<ui-button>/g, '<button as-element="ui-button">')
      .replace(/<ui-button /g, '<button as-element="ui-button" ')
      .replace(/<\/ui-button>/g, '</button>')
      .replace(/\sui-icon-button(?:="")?(?=\s|>)/g, ' as-element="ui-icon-button"')
      .replace(/\sui-button(?:="")?(?=\s|>)/g, ' as-element="ui-button"');
  }
}
