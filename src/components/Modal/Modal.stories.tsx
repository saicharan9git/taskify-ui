import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";

const meta: Meta<typeof Modal> = {
  title: "Taskify UI / Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="p-8">
        <Button label="Open Modal" onClick={() => setOpen(true)} />
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Confirm Action"
          description="Are you sure you want to proceed with this action?"
          footer={
            <>
              <Button label="Cancel" variant="ghost" onClick={() => setOpen(false)} />
              <Button label="Confirm" variant="primary" onClick={() => setOpen(false)} />
            </>
          }
        >
          <p className="text-sm text-gray-400">
            This action cannot be undone. Please review before confirming.
          </p>
        </Modal>
      </div>
    );
  },
};

export const CreateTaskModal: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="p-8">
        <Button label="+ New Task" onClick={() => setOpen(true)} />
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Create New Task"
          description="Fill in the details for the new task."
          size="lg"
          footer={
            <>
              <Button label="Cancel" variant="secondary" onClick={() => setOpen(false)} />
              <Button label="Create Task" variant="primary" onClick={() => setOpen(false)} />
            </>
          }
        >
          <div className="flex flex-col gap-4">
            <Input label="Task Title" placeholder="e.g. Build login page" fullWidth />
            <Input label="Assignee" placeholder="Search team members..." fullWidth />
            <Input label="Due Date" type="text" placeholder="Apr 20, 2025" fullWidth />
          </div>
        </Modal>
      </div>
    );
  },
};

export const DeleteConfirmModal: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="p-8">
        <Button label="Delete Task" variant="danger" onClick={() => setOpen(true)} />
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Delete Task"
          description="This action is permanent and cannot be undone."
          size="sm"
          footer={
            <>
              <Button label="Cancel" variant="ghost" onClick={() => setOpen(false)} />
              <Button label="Delete" variant="danger" onClick={() => setOpen(false)} />
            </>
          }
        >
          <p className="text-sm text-gray-400">
            You're about to delete <span className="text-gray-100 font-medium">"Build Login Page"</span>. All subtasks and comments will also be deleted.
          </p>
        </Modal>
      </div>
    );
  },
};
