import { ChatSession } from "./ChatSession";

export class Workspace {
  constructor(
    public id: string,
    public description: string,
    public chatSessions: ChatSession[] = [],
  ) {}

  static createEmptyWorkspace(): Workspace {
    return new Workspace(crypto.randomUUID(), '', []);
  }
}
