import { Button } from "@/components/ui/button";
import { createFileRoute, retainSearchParams } from "@tanstack/solid-router";
import { vListCompaniesData } from "@erp/sdk/valibot";
import { listCompaniesOptions } from "@erp/sdk/query-options";
import { ListCompanies } from "@/features/companies/components/ListCompanies";

export const Route = createFileRoute("/_appshell/directory/_header/companies/")(
  {
    component: RouteComponent,
    validateSearch: vListCompaniesData.entries.query,
    search: {
      middlewares: [retainSearchParams(["page", "page_size"])],
    },
    loaderDeps: ({ search }) => search,
    loader: ({ context: { queryClient }, deps }) => {
      return queryClient.ensureQueryData(listCompaniesOptions({ query: deps }));
    },
  },
);

function RouteComponent() {
  return (
    <>
      <div class="flex items-center justify-between px-6 h-11">
        <div class="flex flex-col">
          <h2 class="text-md tracking-tight leading-none font-medium">
            Công ty
          </h2>
        </div>

        <div class="flex items-center gap-2">
          <Button>Thêm</Button>
        </div>
      </div>
      <ListCompanies />
    </>
  );
}
