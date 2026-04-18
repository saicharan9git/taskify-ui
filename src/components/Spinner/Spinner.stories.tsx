import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./Spinner";

const meta: Meta<typeof Spinner> = {
  title: "Taskify UI / Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { size: "md", variant: "primary" },
};

export const WithLabel: Story = {
  args: { size: "md", variant: "primary", label: "Loading tasks..." },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-4">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-4">
      <Spinner size="md" variant="primary" label="Primary" />
      <Spinner size="md" variant="muted" label="Muted" />
    </div>
  ),
};
