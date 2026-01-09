import { createSignal, For, Show } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
} from "@tanstack/solid-table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationPages,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  enableFiltering?: boolean;
  enablePagination?: boolean;
  pageSize?: number;
}

export function DataTable<TData>(props: DataTableProps<TData>) {
  const [columnFilters, setColumnFilters] = createSignal<ColumnFiltersState>(
    [],
  );
  const [pagination, setPagination] = createSignal<PaginationState>({
    pageIndex: 0,
    pageSize: props.pageSize || 10,
  });

  const table = createSolidTable({
    get data() {
      return props.data;
    },
    get columns() {
      return props.columns;
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel:
      props.enableFiltering !== false ? getFilteredRowModel() : undefined,
    getPaginationRowModel:
      props.enablePagination !== false ? getPaginationRowModel() : undefined,
    state: {
      get columnFilters() {
        return columnFilters();
      },
      get pagination() {
        return pagination();
      },
    },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
  });

  // Convert TanStack Table pagination (0-based) to Ark UI pagination (1-based)
  const currentPage = () => pagination().pageIndex + 1;
  const totalPages = () => table.getPageCount();
  const totalItems = () => props.data.length;

  const handlePageChange = (details: { page: number }) => {
    // Convert 1-based page to 0-based pageIndex
    table.setPageIndex(details.page - 1);
  };

  return (
    <div class="w-full min-h-0">
      <Table class="border">
        <TableHeader>
          <For each={table.getHeaderGroups()}>
            {(headerGroup) => (
              <TableRow>
                <For each={headerGroup.headers}>
                  {(header) => (
                    <TableHead>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  )}
                </For>
              </TableRow>
            )}
          </For>
        </TableHeader>
        <TableBody>
          <For each={table.getRowModel().rows}>
            {(row) => (
              <TableRow>
                <For each={row.getVisibleCells()}>
                  {(cell) => (
                    <TableCell>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  )}
                </For>
              </TableRow>
            )}
          </For>
        </TableBody>
      </Table>

      {/* Pagination */}
      <Show when={props.enablePagination !== false && totalPages() > 0}>
        <div class="mt-4">
          <Pagination
            count={totalItems()}
            pageSize={pagination().pageSize}
            page={currentPage()}
            onPageChange={handlePageChange}
            siblingCount={1}
          >
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
              <PaginationPages />
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Show>
    </div>
  );
}
