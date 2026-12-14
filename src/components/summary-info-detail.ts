import { bindable, watch } from 'aurelia';
import { ChatSession } from '../models/ChatSession';
import { SummarySession } from '../models/SummarySession';
import type { MasterDetailContext } from './lib/master-detail-view/master-detail-view';

export class SummaryInfoDetail {
  /** The chat session being described. In a master-detail-view this is the context's currentItem. */
  @bindable chat: ChatSession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** Text of the add-tag input. */
  newTag = '';

  get summary(): SummarySession | null {
    return this.chat?.summarySession ?? null;
  }

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.chat = (context.currentItem as ChatSession | null | undefined) ?? null;
  }

  @watch((view: SummaryInfoDetail) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const chat = (item as ChatSession | null | undefined) ?? null;
    if (chat !== this.chat) this.chat = chat;
  }

  chatChanged(): void {
    this.newTag = '';
  }

  /**
   * The timestamp as a datetime-local string ("YYYY-MM-DDTHH:mm"), in local
   * time. Empty or unparseable input is ignored, so the model never holds an
   * Invalid Date.
   */
  get timestampText(): string {
    const timestamp = this.summary?.timestamp;
    if (!timestamp || isNaN(timestamp.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${timestamp.getFullYear()}-${pad(timestamp.getMonth() + 1)}-${pad(timestamp.getDate())}`
      + `T${pad(timestamp.getHours())}:${pad(timestamp.getMinutes())}`;
  }
  set timestampText(text: string) {
    if (!this.summary || !text) return;
    const parsed = new Date(text);
    if (isNaN(parsed.getTime())) return;
    this.summary.timestamp = parsed;
  }

  /** Adds the typed tag, trimmed; blanks and duplicates are skipped. */
  addTag(): void {
    const summary = this.summary;
    if (!summary) return;
    const tag = this.newTag.trim();
    this.newTag = '';
    if (!tag || summary.tags.includes(tag)) return;
    summary.tags = [...summary.tags, tag];
  }

  removeTag(tag: string): void {
    const summary = this.summary;
    if (!summary) return;
    summary.tags = summary.tags.filter(existing => existing !== tag);
  }

  onTagKeydown(event: KeyboardEvent): boolean {
    if (event.key === 'Enter') {
      this.addTag();
      return false;
    }
    return true;
  }
}
