import { Workbench } from '../../../src/models/Workbench';
import { createMockWorkspace_Default } from './workspace-default.mock';
import {
  createMockWorkspace_EmptySession,
  createMockWorkspace_EmptyWorkspace,
  createMockWorkspace_NullSummary,
} from './workspace-empty.mock';
import { createMockWorkspace_ScrollTest } from './workspace-scroll-test.mock';
import { createMockWorkspace_Single } from './workspace-single.mock';

export function createMockWorkbench_All(): Workbench {
  const id = crypto.randomUUID();
  const label = 'All Workbench (workbench-all.mock.ts)';
  const workspaces = [
    createMockWorkspace_Default(),
    createMockWorkspace_EmptyWorkspace(),
    createMockWorkspace_EmptySession(),
    createMockWorkspace_NullSummary(),
    createMockWorkspace_ScrollTest(),
    createMockWorkspace_Single(),
  ];
  const activeWorkspaceId = workspaces[0].id;
  const createdAt = new Date();
  const updatedAt = new Date();
  return new Workbench(id, label, workspaces, activeWorkspaceId, createdAt, updatedAt);
}
