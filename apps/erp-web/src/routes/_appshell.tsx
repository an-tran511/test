import { AppShell } from '@mantine/core';
import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_appshell')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AppShell header={{ height: { base: 48 } }}>
      <Outlet />
    </AppShell>
  );
}
