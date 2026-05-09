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
      options: ["primary", "secondary", "danger", "danger-solid", "ghost", "outline", "icon-only"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

const BellIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M8 1a5 5 0 0 1 5 5v2l1 2H2l1-2V6a5 5 0 0 1 5-5zM6 13a2 2 0 0 0 4 0"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-9"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 2v12M2 8h12"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5l3 3" strokeLinecap="round"/>
  </svg>
);

export const Primary: Story = {
  args: { label: "Sign In", variant: "primary", size: "md" },
};

export const Secondary: Story = {
  args: { label: "Cancel", variant: "secondary", size: "md" },
};

export const Danger: Story = {
  args: { label: "Delete Task", variant: "danger", size: "md" },
};

export const DangerSolid: Story = {
  args: { label: "Delete Permanently", variant: "danger-solid", size: "md" },
};

export const Ghost: Story = {
  args: { label: "Learn More", variant: "ghost", size: "md" },
};

export const Outline: Story = {
  args: { label: "View Board", variant: "outline", size: "md" },
};

export const IconOnlyBell: Story = {
  args: {
    variant: "icon-only",
    size: "md",
    icon: <BellIcon />,
    tooltip: "Notifications",
  },
};

export const IconOnlySearch: Story = {
  args: {
    variant: "icon-only",
    size: "md",
    icon: <SearchIcon />,
    tooltip: "Search",
  },
};

export const Loading: Story = {
  args: { label: "Signing in...", variant: "primary", size: "md", loading: true },
};

export const Disabled: Story = {
  args: { label: "Unavailable", variant: "primary", size: "md", disabled: true },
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

export const WithLeftIcon: Story = {
  args: {
    label: "New Task",
    variant: "primary",
    size: "md",
    leftIcon: <PlusIcon />,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button label="Primary" variant="primary" />
      <Button label="Secondary" variant="secondary" />
      <Button label="Danger" variant="danger" />
      <Button label="Danger Solid" variant="danger-solid" />
      <Button label="Ghost" variant="ghost" />
      <Button label="Outline" variant="outline" />
      <Button variant="icon-only" icon={<BellIcon />} tooltip="Notifications" />
      <Button variant="icon-only" icon={<TrashIcon />} tooltip="Delete" />
    </div>
  ),
};

export const IconOnlySizes: Story = {
  render: () => (
    <div className="flex items-center gap-3 p-4">
      <Button variant="icon-only" size="sm" icon={<BellIcon />} tooltip="Small" />
      <Button variant="icon-only" size="md" icon={<BellIcon />} tooltip="Medium" />
      <Button variant="icon-only" size="lg" icon={<BellIcon />} tooltip="Large" />
    </div>
  ),
};
