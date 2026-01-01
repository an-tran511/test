import DirectoryIcon from '@/assets/icons/directory.svg?react';
import { ModuleMainIcon } from '@/components/ModuleIcon';
import { AppShell, Group, Title } from '@mantine/core';
import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_appshell/directory/_header')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <AppShell.Header px="lg" withBorder={false}>
        <Group h="100%">
          <Group gap="4">
            <ModuleMainIcon
              icon={<DirectoryIcon width={30} height={26} />}
              onBack={() => console.log('back')}
            />
            <Title size="h4" fw={500}>
              Danh bạ
            </Title>
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </>
  );
}
