export type ChatItemSource = {
  chatItemId: string;
  start?: number;
  end?: number;
};

export class SummaryProvenance {
  constructor(
    public sources: ChatItemSource[] = [],
  ) {}
}
