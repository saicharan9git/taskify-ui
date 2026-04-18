import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Taskify UI / Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "ghost", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { label: "Sign In", variant: "primary", size: "md" },
};

export const Secondary: Story = {
  args: { label: "Cancel", variant: "secondary", size: "md" },
};

export const Danger: Story = {
  args: { label: "Delete Task", variant: "danger", size: "md" },
};

export const Ghost: Story = {
  args: { label: "Learn More", variant: "ghost", size: "md" },
};

export const Outline: Story = {
  args: { label: "View Board", variant: "outline", size: "md" },
};

export const Loading: Story = {
  args: { label: "Signing in...", variant: "primary", size: "md", loading: true },
};

export const Disabled: Story = {
  args: { label: "Unavailable", variant: "primary", size: "md", disabled: true },
};

export const Small: Story = {
  args: { label: "Small", variant: "primary", size: "sm" },
};

export const Large: Story = {
  args: { label: "Large Button", variant: "primary", size: "lg" },
};

export const FullWidth: Story = {
  args: { label: "Continue", variant: "primary", size: "md", fullWidth: true },
};

export const WithRightIcon: Story = {
  args: {
    label: "Next Step",
    variant: "primary",
    size: "md",
    rightIcon: <span>→</span>,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button label="Primary" variant="primary" />
      <Button label="Secondary" variant="secondary" />
      <Button label="Danger" variant="danger" />
      <Button label="Ghost" variant="ghost" />
      <Button label="Outline" variant="outline" />
    </div>
  ),
};
