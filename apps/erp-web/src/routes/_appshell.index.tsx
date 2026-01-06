import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/_appshell/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello World!</div>;
}
