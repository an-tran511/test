import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/_appshell/directory/_header/companies/")(
  {
    component: RouteComponent,
  },
);

function RouteComponent() {
  return (
    <div class="flex items-center justify-between border-b px-6 h-11">
      <div class="flex flex-col">
        <h2 class="text-md tracking-tight leading-none font-medium">Công ty</h2>
      </div>

      <div class="flex items-center gap-2">
        <Button>Thêm</Button>
      </div>
    </div>
  );
}
