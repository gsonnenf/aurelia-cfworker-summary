import { Workspace } from "./Workspace";

export class Workbench {
  constructor(
    public id: string,
    public label: string,
    public workspaces: Workspace[] = [],
    public activeWorkspaceId: string | null = null,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
  ) {}

  getWorkspaceById(id: string): Workspace | undefined {
    return this.workspaces.find((workspace) => workspace.id === id);
  }

  static createEmptyWorkbench(): Workbench {
    return new Workbench(crypto.randomUUID(), '');
  }
}
