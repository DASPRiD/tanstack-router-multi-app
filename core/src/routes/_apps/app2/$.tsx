import { createFileRoute } from "@tanstack/react-router";
import Main from "@repo/app2/main.js";

export const Route = createFileRoute("/_apps/app2/$")({
  component: Main,
});
