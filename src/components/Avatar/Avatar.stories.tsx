import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarGroup } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Taskify UI / Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: "https://i.pravatar.cc/150?img=8",
    name: "Alex Johnson",
    size: "md",
  },
};

export const WithInitials: Story = {
  args: {
    name: "Sarah Connor",
    size: "md",
  },
};

export const OnlineStatus: Story = {
  render: () => (
    <div className="flex gap-4 p-4">
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="md" online={true} />
      <Avatar src="https://i.pravatar.cc/150?img=12" name="Sarah" size="md" online={false} />
      <Avatar name="Mike Ross" size="md" online={true} />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4 p-4">
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="xs" />
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="sm" />
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="md" />
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="lg" />
      <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="xl" />
    </div>
  ),
};

export const Group: StoryObj<typeof AvatarGroup> = {
  render: () => (
    <div className="p-4">
      <AvatarGroup
        size="sm"
        avatars={[
          { src: "https://i.pravatar.cc/150?img=8", name: "Alex Johnson" },
          { src: "https://i.pravatar.cc/150?img=12", name: "Sarah Connor" },
          { src: "https://i.pravatar.cc/150?img=3", name: "Mike Ross" },
          { name: "Harvey Specter" },
          { name: "Donna Paulsen" },
          { name: "Louis Litt" },
        ]}
        max={4}
      />
    </div>
  ),
};
