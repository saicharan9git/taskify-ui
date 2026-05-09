import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Taskify UI / Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { label: "Default", variant: "default" } };
export const Primary: Story = { args: { label: "Active", variant: "primary" } };
export const Success: Story = { args: { label: "Done", variant: "success" } };
export const Warning: Story = { args: { label: "In Progress", variant: "warning" } };
export const Danger: Story = { args: { label: "Blocked", variant: "danger" } };
export const Info: Story = { args: { label: "Review", variant: "info" } };
export const Purple: Story = { args: { label: "Design", variant: "purple" } };
export const WithDot: Story = { args: { label: "In Progress", variant: "warning", dot: true } };
export const Removable: Story = { args: { label: "React", variant: "info", removable: true } };

export const CounterVariant: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4">
      <div className="flex items-center gap-2 text-sm text-gray-300">
        Projects <Badge label="4" variant="primary" size="counter" />
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-300">
        My Tasks <Badge label="12" variant="primary" size="counter" />
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-300">
        Overdue <Badge label="2" variant="danger" size="counter" />
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge label="Default" variant="default" dot />
      <Badge label="Active" variant="primary" dot />
      <Badge label="Done" variant="success" dot />
      <Badge label="In Progress" variant="warning" dot />
      <Badge label="Blocked" variant="danger" dot />
      <Badge label="Review" variant="info" dot />
      <Badge label="Design" variant="purple" dot />
    </div>
  ),
};

export const KanbanBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge label="Dev" variant="primary" />
      <Badge label="Design" variant="purple" />
      <Badge label="Testing" variant="info" />
      <Badge label="Research" variant="warning" />
      <Badge label="Content" variant="success" />
      <Badge label="API" variant="danger" />
    </div>
  ),
};

export const TaskStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge label="To Do" variant="default" />
      <Badge label="In Progress" variant="warning" dot />
      <Badge label="In Review" variant="info" dot />
      <Badge label="Done" variant="success" dot />
      <Badge label="Blocked" variant="danger" dot />
    </div>
  ),
};
