import { bindable } from 'aurelia';

/** Debug view: renders whatever is bound to `item` as indented JSON text. */
export class JsonText {
  @bindable item: unknown;

  get json(): string {
    if (this.item === undefined) {
      return 'undefined';
    }
    // The objects on the path from the root down to the value being written.
    // An object is only circular if it is one of its own ancestors; the same
    // object reached again along a different path is written out in full.
    const ancestors: object[] = [];
    return JSON.stringify(this.item, function (this: unknown, _key, value: unknown) {
      if (typeof value !== 'object' || value === null) {
        return value;
      }
      while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) {
        ancestors.pop();
      }
      if (ancestors.includes(value)) {
        return '[Circular]';
      }
      ancestors.push(value);
      return value;
    }, 2);
  }
}
