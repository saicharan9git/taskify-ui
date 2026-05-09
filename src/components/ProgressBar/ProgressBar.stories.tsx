import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Taskify UI / ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  args: { value: 65, color: "amber", size: "sm" },
};

export const WithLabel: Story = {
  args: { value: 78, color: "amber", size: "sm", showLabel: true },
};

export const WithLabelText: Story = {
  args: { value: 45, color: "blue", size: "md", showLabel: true, label: "Progress" },
};

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4 w-64">
      <ProgressBar value={78} color="amber" showLabel label="E-Commerce" />
      <ProgressBar value={45} color="blue"  showLabel label="Mobile App" />
      <ProgressBar value={90} color="green" showLabel label="API Integration" />
      <ProgressBar value={22} color="orange" showLabel label="Analytics" />
      <ProgressBar value={30} color="red"   showLabel label="Overdue tasks" />
      <ProgressBar value={60} color="purple" showLabel label="Design sprint" />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4 w-64">
      <ProgressBar value={65} color="amber" size="xs" showLabel label="Extra small" />
      <ProgressBar value={65} color="amber" size="sm" showLabel label="Small" />
      <ProgressBar value={65} color="amber" size="md" showLabel label="Medium" />
    </div>
  ),
};

export const ProjectCards: Story = {
  render: () => (
    <div className="flex flex-col gap-3 p-4 w-64">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p className="text-sm font-bold text-gray-100 mb-3">E-Commerce Redesign</p>
        <ProgressBar value={78} color="amber" size="sm" showLabel />
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p className="text-sm font-bold text-gray-100 mb-3">Mobile App v2.0</p>
        <ProgressBar value={45} color="blue" size="sm" showLabel />
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p className="text-sm font-bold text-gray-100 mb-3">API Integration</p>
        <ProgressBar value={90} color="green" size="sm" showLabel />
      </div>
    </div>
  ),
};
