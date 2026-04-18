import type { Preview } from "@storybook/react";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "dark",
      values: [
        { name: "dark", value: "#030712" },
        { name: "card", value: "#111827" },
        { name: "light", value: "#f9fafb" },
      ],
    },
    layout: "centered",
  },
};

export default preview;
