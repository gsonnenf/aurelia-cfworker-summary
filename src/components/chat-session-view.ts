import { bindable } from 'aurelia';
import { ChatSession } from '../models/ChatSession';

export class ChatSessionView {
  @bindable sessions: ChatSession[] = [];
  @bindable selected: ChatSession | null = null;

  binding() {
    if (!this.selected && this.sessions.length > 0) {
      this.selected = this.sessions[0];
    }
  }

  select(session: ChatSession) {
    this.selected = session;
  }
}
