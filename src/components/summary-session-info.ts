import { bindable, watch } from 'aurelia';
import { SummarySession } from '../models/SummarySession';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class SummarySessionInfo {
  /** The list being described. In a master-detail-view this is the context's currentItem. */
  @bindable list: SummarySession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** Text of the add-tag input. */
  newTag = '';

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.list = (context.currentItem as SummarySession | null | undefined) ?? null;
  }

  @watch((view: SummarySessionInfo) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const list = (item as SummarySession | null | undefined) ?? null;
    if (list !== this.list) this.list = list;
  }

  listChanged(): void {
    this.newTag = '';
  }

  /**
   * The timestamp as a datetime-local string ("YYYY-MM-DDTHH:mm"), in local
   * time. Empty or unparseable input is ignored, so the model never holds an
   * Invalid Date.
   */
  get timestampText(): string {
    const timestamp = this.list?.timestamp;
    if (!timestamp || isNaN(timestamp.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${timestamp.getFullYear()}-${pad(timestamp.getMonth() + 1)}-${pad(timestamp.getDate())}`
      + `T${pad(timestamp.getHours())}:${pad(timestamp.getMinutes())}`;
  }
  set timestampText(text: string) {
    if (!this.list || !text) return;
    const parsed = new Date(text);
    if (isNaN(parsed.getTime())) return;
    this.list.timestamp = parsed;
  }

  /** Adds the typed tag, trimmed; blanks and duplicates are skipped. */
  addTag(): void {
    if (!this.list) return;
    const tag = this.newTag.trim();
    this.newTag = '';
    if (!tag || this.list.tags.includes(tag)) return;
    this.list.tags = [...this.list.tags, tag];
  }

  removeTag(tag: string): void {
    if (!this.list) return;
    this.list.tags = this.list.tags.filter(existing => existing !== tag);
  }

  onTagKeydown(event: KeyboardEvent): boolean {
    if (event.key === 'Enter') {
      this.addTag();
      return false;
    }
    return true;
  }
}
