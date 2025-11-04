import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { routeTree } from "@repo/core/routeTree.gen.js";

const container = document.getElementById("root");

if (!container) {
    throw new Error("Root element missing");
}

const root = createRoot(container);

const router = createRouter({
    routeTree,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}

root.render(
    <StrictMode>
        <RouterProvider
            router={router}
        />
    </StrictMode>,
);
