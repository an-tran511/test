import classes from '@/components/Header/Header.module.css';
import { Button, Group, Stack, Title } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';

export const Route = createFileRoute('/_appshell/directory/_header/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Stack>
      <Group
        px="lg"
        h="48"
        justify="space-between"
        className={classes.borderBottom}
      >
        <Title size="h4" fw={500}>
          Danh bạ
        </Title>
        <Button leftSection={<PlusIcon width={16} height={16} />}>
          Thêm liên lạc
        </Button>
      </Group>
    </Stack>
  );
}
