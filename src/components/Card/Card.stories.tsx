import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from "./Card";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";

const meta: Meta<typeof Card> = {
  title: "Taskify UI / Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Project Alpha</CardTitle>
        <CardDescription>A brief description of this project and its goals.</CardDescription>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-gray-400">
          This card contains the main content area. You can put anything here — stats, lists, charts.
        </p>
      </CardBody>
      <CardFooter>
        <Button label="View Project" variant="primary" size="sm" />
        <Button label="Archive" variant="ghost" size="sm" />
      </CardFooter>
    </Card>
  ),
};

export const Bordered: Story = {
  render: () => (
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>Task Summary</CardTitle>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-gray-400">Bordered variant with subtle background.</p>
      </CardBody>
    </Card>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>Strong shadow for floating elements.</CardDescription>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-gray-400">Use this for modals, dropdowns, or popovers.</p>
      </CardBody>
    </Card>
  ),
};

export const Hoverable: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      {["Design System", "API Integration", "Dashboard UI", "Auth Flow"].map((title) => (
        <Card key={title} hoverable>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="mt-1">Click to open project</CardDescription>
        </Card>
      ))}
    </div>
  ),
};

export const TaskCard: Story = {
  render: () => (
    <Card variant="bordered" padding="md">
      <div className="flex items-start justify-between mb-3">
        <Badge label="In Progress" variant="warning" />
        <span className="text-xs text-gray-500">Due Apr 20</span>
      </div>
      <CardTitle>Build Login Page</CardTitle>
      <CardDescription>Create the login UI with form validation and mock API integration.</CardDescription>
      <CardFooter>
        <div className="flex -space-x-2">
          {[8, 12, 3].map((n) => (
            <img
              key={n}
              src={`https://i.pravatar.cc/32?img=${n}`}
              className="w-7 h-7 rounded-full border-2 border-gray-900"
              alt="avatar"
            />
          ))}
        </div>
        <span className="text-xs text-gray-500 ml-auto">3 subtasks</span>
      </CardFooter>
    </Card>
  ),
};
