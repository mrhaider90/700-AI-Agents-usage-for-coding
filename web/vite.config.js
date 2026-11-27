import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/700+Ai-Agents-Projects/",
  plugins: [react()],
  server: {
    fs: {
      allow: [".."],
    },
  },
});
