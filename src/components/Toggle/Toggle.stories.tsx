import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "./Toggle";

const meta: Meta<typeof Toggle> = {
  title: "Taskify UI / Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: { defaultChecked: false },
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const WithLabel: Story = {
  args: {
    label: "Task assigned to me",
    description: "Get notified when someone assigns a task to you",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: { defaultChecked: true, disabled: true },
};

export const SmallSize: Story = {
  args: { defaultChecked: true, size: "sm" },
};

export const SettingsPanel: Story = {
  render: () => (
    <div className="w-96 bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-0 divide-y divide-gray-800">
      <div className="py-3">
        <Toggle
          label="Task assigned to me"
          description="Get notified when someone assigns a task to you"
          defaultChecked={true}
        />
      </div>
      <div className="py-3">
        <Toggle
          label="Comments on my tasks"
          description="Notify when someone comments on your tasks"
          defaultChecked={true}
        />
      </div>
      <div className="py-3">
        <Toggle
          label="Task due date reminders"
          description="Remind me 24hrs before a task is due"
          defaultChecked={false}
        />
      </div>
      <div className="py-3">
        <Toggle
          label="Weekly digest email"
          description="Summary of your week every Monday morning"
          defaultChecked={true}
        />
      </div>
    </div>
  ),
};
