import { createFileRoute } from "@tanstack/solid-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello World!
      <Button>
        <a href="/docs">Docs</a>
      </Button>
    </div>
  );
}
