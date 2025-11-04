import { createRouter, RouterProvider } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { routeTree } from "./routeTree.gen.js";

export const router = createRouter({
    routeTree,
    basepath: "/app1/",
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
});

const Main = (): ReactNode => (
    <RouterProvider router={router} />
);

export default Main;
