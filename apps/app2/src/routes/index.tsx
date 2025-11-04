import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

const Root = (): ReactNode => "Hello App 2";

export const Route = createFileRoute("/")({
    component: Root,
});
