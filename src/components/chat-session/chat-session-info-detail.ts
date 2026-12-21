import { bindable, watch } from 'aurelia';
import { ChatSession } from '../../models/ChatSession';
import { SummarySession } from '../../models/SummarySession';
import type { MasterDetailContext } from '../lib/master-detail-view/master-detail-view';

export class ChatSessionInfoDetail {
  /** The chat session being described. In a master-detail-view this is the context's currentItem. */
  @bindable chatSession: ChatSession | null = null;

  /** Set only when composed as a master-detail-view pane. */
  context: MasterDetailContext | null = null;

  /** Text of the add-tag input. */
  newTag = '';

  get summarySession(): SummarySession | null {
    return this.chatSession?.summarySession ?? null;
  }

  activate(context: MasterDetailContext): void {
    this.context = context;
    this.chatSession = (context.currentItem as ChatSession | null | undefined) ?? null;
  }

  @watch((view: ChatSessionInfoDetail) => view.context?.currentItem)
  contextItemChanged(item: unknown): void {
    if (!this.context) return;
    const chatSession = (item as ChatSession | null | undefined) ?? null;
    if (chatSession !== this.chatSession) this.chatSession = chatSession;
  }

  chatSessionChanged(): void {
    this.newTag = '';
  }

  /** Adds the typed tag, trimmed; blanks and duplicates are skipped. */
  addTag(): void {
    const summarySession = this.summarySession;
    if (!summarySession) return;
    const tag = this.newTag.trim();
    this.newTag = '';
    if (!tag || summarySession.tags.includes(tag)) return;
    summarySession.tags = [...summarySession.tags, tag];
  }

  removeTag(tag: string): void {
    const summarySession = this.summarySession;
    if (!summarySession) return;
    summarySession.tags = summarySession.tags.filter(existing => existing !== tag);
  }

  onTagKeydown(event: KeyboardEvent): boolean {
    if (event.key === 'Enter') {
      this.addTag();
      return false;
    }
    return true;
  }
}
