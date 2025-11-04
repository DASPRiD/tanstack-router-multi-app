import { createFileRoute } from "@tanstack/react-router";
import Main from "@repo/app1/main.js";

export const Route = createFileRoute("/_apps/app1/$")({
  component: Main,
});
