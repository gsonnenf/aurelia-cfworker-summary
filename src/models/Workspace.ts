import { ChatSession } from "./ChatSession";

export class Workspace {
  constructor(
    public id: string,
    public chatSessions: ChatSession[] = [],
    public label: string,
    public description: string,
  ) {}

  static createEmptyWorkspace(): Workspace {
    return new Workspace(crypto.randomUUID(), [], '', '');
  }
}
