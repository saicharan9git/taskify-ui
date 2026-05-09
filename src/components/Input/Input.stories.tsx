import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Taskify UI / Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#030712" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="1" y="3" width="14" height="10" rx="2" /><path d="M1 5l7 5 7-5" />
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="7" width="10" height="8" rx="1.5" /><path d="M5 7V5a3 3 0 0 1 6 0v2" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5l3 3" strokeLinecap="round" />
  </svg>
);

export const Default: Story = {
  args: { label: "Full Name", placeholder: "John Doe", state: "default", size: "md" },
};

export const WithEmailIcon: Story = {
  args: { label: "Email Address", placeholder: "you@taskify.com", type: "email", leftIcon: <EmailIcon />, size: "md" },
};

export const Password: Story = {
  args: { label: "Password", placeholder: "••••••••", type: "password", leftIcon: <LockIcon />, size: "md" },
};

export const SearchInput: Story = {
  args: { placeholder: "Search tasks...", type: "search", leftIcon: <SearchIcon />, size: "md" },
};

export const Textarea: Story = {
  args: {
    label: "Short Bio",
    placeholder: "Tell your teammates a bit about yourself...",
    type: "textarea",
    rows: 4,
    size: "md",
    fullWidth: true,
  },
};

export const TextareaWithCharCount: Story = {
  args: {
    label: "Short Bio",
    placeholder: "Tell your teammates a bit about yourself...",
    type: "textarea",
    rows: 4,
    maxLength: 160,
    showCharCount: true,
    size: "md",
    fullWidth: true,
    helperText: "Shown on your profile and team page",
  },
};

export const CommentBox: Story = {
  args: {
    placeholder: "Add a comment...",
    type: "textarea",
    rows: 2,
    size: "md",
    fullWidth: true,
  },
};

export const ErrorState: Story = {
  args: {
    label: "Email Address",
    placeholder: "you@taskify.com",
    type: "email",
    state: "error",
    errorText: "Please enter a valid email address",
    defaultValue: "invalid-email",
  },
};

export const SuccessState: Story = {
  args: { label: "Username", placeholder: "your_username", state: "success", defaultValue: "alex_johnson" },
};

export const DisabledState: Story = {
  args: { label: "Role", defaultValue: "Project Manager", state: "disabled" },
};

export const WithHelperText: Story = {
  args: {
    label: "Password",
    placeholder: "••••••••",
    type: "password",
    helperText: "Must be at least 8 characters long",
    leftIcon: <LockIcon />,
  },
};
