import DirectoryIcon from '@/assets/icons/directory.svg?react';
import { ModuleMainIcon } from '@/components/ui/ModuleIcon';
import { AppShell, Group } from '@mantine/core';
import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_appshell/directory/_header')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <AppShell.Header px="lg" withBorder={false}>
        <Group h="100%">
          <ModuleMainIcon
            icon={<DirectoryIcon width={30} height={26} />}
            onBack={() => console.log('back')}
            title="Danh bạ"
          />
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </>
  );
}
