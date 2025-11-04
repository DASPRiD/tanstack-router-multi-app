import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const Root = (): ReactNode => (
    <div>
        <h1>Welcome to the Multi-App Portal</h1>
        <ul>
            <li><Link to="/app1/$">Go to App 1</Link></li>
            <li><Link to="/app2/$">Go to App 2</Link></li>
        </ul>
    </div>
);

export const Route = createFileRoute("/")({
    component: Root,
});
