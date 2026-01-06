import { AppHeader, AppMain } from "@/components/ui/app-shell";
import { createFileRoute, Outlet } from "@tanstack/solid-router";
import DirectoryIcon from "./-DirectoryIcon";

export const Route = createFileRoute("/_appshell/directory/_header")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <AppHeader>
        <div class="flex items-center gap-2">
          <DirectoryIcon />
          <h1 class="scroll-m-20 text-center font-medium text-lg tracking-tight text-balance">
            Danh bạ
          </h1>
        </div>
      </AppHeader>
      <AppMain>
        <Outlet />
      </AppMain>
    </>
  );
}
