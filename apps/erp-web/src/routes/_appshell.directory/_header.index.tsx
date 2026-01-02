import { Stack } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_appshell/directory/_header/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <Stack>Dashboard</Stack>;
}
