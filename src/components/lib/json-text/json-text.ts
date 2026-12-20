import { bindable } from 'aurelia';

/** Debug view: renders whatever is bound to `item` as indented JSON text. */
export class JsonText {
  @bindable item: unknown;

  get json(): string {
    if (this.item === undefined) {
      return 'undefined';
    }
    const seen = new WeakSet<object>();
    return JSON.stringify(this.item, (_key, value: unknown) => {
      if (typeof value === 'object' && value !== null) {
        if (seen.has(value)) {
          return '[Circular]';
        }
        seen.add(value);
      }
      return value;
    }, 2);
  }
}
