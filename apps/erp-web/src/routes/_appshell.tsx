import { AppShell } from "@/components/ui/app-shell";
import { createFileRoute, Outlet } from "@tanstack/solid-router";

export const Route = createFileRoute("/_appshell")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
