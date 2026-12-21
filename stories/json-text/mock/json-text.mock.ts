export const createMockBasicItem = () => ({
  firstName: 'Ada',
  lastName: 'Lovelace',
  occupation: 'Mathematician',
});

export const createMockLongItem = () => ({
  id: 'workspace-42',
  name: 'Research Workspace',
  createdAt: new Date('2026-01-15T09:30:00Z'),
  archived: false,
  owner: {
    name: 'Grace Hopper',
    roles: ['admin', 'editor'],
    preferences: {
      theme: 'dark',
      notifications: { email: true, push: false },
    },
  },
  sessions: [
    {
      id: 1,
      title: 'Kickoff',
      summaries: [
        { order: 0, text: 'Agreed on scope' },
        { order: 1, text: 'Assigned owners' },
      ],
    },
    {
      id: 2,
      title: 'Review',
      summaries: [],
    },
  ],
  tags: null,
  rename(name: string) { this.name = name; },
  get sessionCount() { return this.sessions.length; },
});

interface MockNode {
  name: string;
  parent?: MockNode;
  children: MockNode[];
}

/**
 * `root.children[0].parent` points back at `root`, which is a true cycle.
 * `shared` is reached twice along different paths but is never its own
 * ancestor, so it must be written out in full both times.
 */
export const createMockCircularItem = () => {
  const shared = { label: 'Shared settings', value: 7 };
  const root: MockNode & { self?: unknown; primary: unknown; backup: unknown } = {
    name: 'root',
    children: [],
    primary: shared,
    backup: shared,
  };
  const child: MockNode = { name: 'child', parent: root, children: [] };
  root.children.push(child);
  root.self = root;
  return root;
};
