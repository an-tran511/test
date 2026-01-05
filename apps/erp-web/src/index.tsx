import { render } from "solid-js/web";
import { RouterProvider, createRouter } from "@tanstack/solid-router";

import { routeTree } from "@/routeTree.gen";

import "@/index.css";

const router = createRouter({ routeTree });

// Register the router instance for type safety
declare module "@tanstack/solid-router" {
  interface Register {
    router: typeof router;
  }
}

const root = document.getElementById("root");
if (root) {
  render(() => <RouterProvider router={router} />, root);
}
