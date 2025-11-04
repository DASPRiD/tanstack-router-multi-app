import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

const Root = (): ReactNode => "Hello App 1";

export const Route = createFileRoute("/")({
    component: Root,
});
