import { router } from "./main.js";

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}
