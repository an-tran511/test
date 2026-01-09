import { Show } from "solid-js";
import { useQuery } from "@tanstack/solid-query";
import { getRouteApi } from "@tanstack/solid-router";
import { listCompaniesOptions } from "@erp/sdk/query-options";
import { DataTable } from "@/components/ui/datatable";

const companiesListRouteApi = getRouteApi(
  "/_appshell/directory/_header/companies/",
);

export const ListCompanies = () => {
  const queryParams = companiesListRouteApi.useSearch();

  const { data, isPending } = useQuery(() => ({
    ...listCompaniesOptions({
      query: {
        page: queryParams().page ?? 1,
        page_size: queryParams().page_size ?? 20,
      },
    }),
  }));

  return (
    <>
      <Show
        when={!isPending}
        fallback={
          <div class="flex items-center justify-center py-12">
            <p class="text-gray-500">Loading companies...</p>
          </div>
        }
      >
        <DataTable
          data={data?.data ?? []}
          columns={[
            {
              header: "Id",
              accessorKey: "id",
            },
            {
              header: "Name",
              accessorKey: "displayName",
            },
          ]}
          enableFiltering={true}
          enablePagination
          pageSize={queryParams().page_size ?? 20}
        />
      </Show>
    </>
  );
};
