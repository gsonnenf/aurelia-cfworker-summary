import { defineAureliaStory, type Meta, type StoryObj } from '@aurelia/storybook';
import { JsonText } from '../../src/components/lib/json-text/json-text';
import { createMockBasicItem, createMockCircularItem, createMockLongItem } from './mock/json-text.mock';

const meta: Meta<JsonText> = {
  title: 'GeneralComponents/JsonText',
  component: JsonText,
};

export default meta;

type Story = StoryObj<JsonText>;

const withItem = (createItem: () => unknown): Story['render'] => () =>
  defineAureliaStory({
    template: '<json-text item.bind="item"></json-text>',
    props: { item: createItem() },
    register: [JsonText],
  });

export const Basic: Story = {
  render: withItem(createMockBasicItem),
};

/** Nested objects and arrays. JSON drops the `rename` function; the getter is written as its value. */
export const Long: Story = {
  render: withItem(createMockLongItem),
};

/**
 * `self` and `children[0].parent` point back at the root and print as
 * "[Circular]". `primary` and `backup` are the same object, but it is not its
 * own ancestor, so it is written out in full both times.
 */
export const Circular: Story = {
  render: withItem(createMockCircularItem),
};
