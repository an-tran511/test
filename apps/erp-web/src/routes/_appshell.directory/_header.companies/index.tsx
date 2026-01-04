import classes from '@/components/ui/Header/Header.module.css';
import { listCompaniesOptions } from '@erp/sdk/query-options';
import { vListCompaniesData } from '@erp/sdk/valibot';
import { Button, Group, Stack, Title } from '@mantine/core';
import { createFileRoute, retainSearchParams } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { unwrap } from 'valibot';

export const Route = createFileRoute('/_appshell/directory/_header/companies/')(
  {
    component: RouteComponent,
    validateSearch: unwrap(vListCompaniesData.entries.query),
    search: {
      middlewares: [retainSearchParams(['page', 'page_size'])],
    },
    loaderDeps: ({ search }) => search,
    loader: ({ context: { queryClient }, deps }) => {
      return queryClient.ensureQueryData(listCompaniesOptions({ query: deps }));
    },
  },
);

function RouteComponent() {
  return (
    <Stack>
      <Stack gap={0}>
        <Group
          px="lg"
          h="48"
          justify="space-between"
          className={classes.borderBottom}
        >
          <Title size="h4" fw={500}>
            Công ty
          </Title>
          <Button leftSection={<PlusIcon width={16} height={16} />}>
            Thêm công ty
          </Button>
        </Group>
        <Group
          px="lg"
          h="48"
          justify="space-between"
          className={classes.borderBottom}
        ></Group>
      </Stack>
    </Stack>
  );
}
