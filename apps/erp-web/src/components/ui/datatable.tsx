import { createSignal, For, Show } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type PaginationState,
} from "@tanstack/solid-table";

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  pageSize?: number;
}

export function DataTable<TData>(props: DataTableProps<TData>) {
  const [sorting, setSorting] = createSignal<SortingState>([]);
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
    getSortedRowModel:
      props.enableSorting !== false ? getSortedRowModel() : undefined,
    getFilteredRowModel:
      props.enableFiltering !== false ? getFilteredRowModel() : undefined,
    getPaginationRowModel:
      props.enablePagination !== false ? getPaginationRowModel() : undefined,
    state: {
      get sorting() {
        return sorting();
      },
      get columnFilters() {
        return columnFilters();
      },
      get pagination() {
        return pagination();
      },
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
  });

  return (
    <div class="w-full">
      {/* Filters */}
      <Show when={props.enableFiltering !== false}>
        <div class="mb-4 flex gap-2 flex-wrap">
          <For each={table.getHeaderGroups()[0]?.headers}>
            {(header) => (
              <Show when={header.column.getCanFilter()}>
                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-gray-700">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </label>
                  <input
                    type="text"
                    value={(header.column.getFilterValue() ?? "") as string}
                    onInput={(e) =>
                      header.column.setFilterValue(e.currentTarget.value)
                    }
                    placeholder={`Filter...`}
                    class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </Show>
            )}
          </For>
        </div>
      </Show>

      {/* Table */}
      <div class="overflow-x-auto border border-gray-200 rounded-lg shadow">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <For each={table.getHeaderGroups()}>
              {(headerGroup) => (
                <tr>
                  <For each={headerGroup.headers}>
                    {(header) => (
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:bg-gray-100"
                        classList={{
                          "cursor-pointer": header.column.getCanSort(),
                        }}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div class="flex items-center gap-2">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext(),
                              )}
                          <Show when={header.column.getCanSort()}>
                            <span class="text-gray-400">
                              {{
                                asc: "↑",
                                desc: "↓",
                              }[header.column.getIsSorted() as string] ?? "↕"}
                            </span>
                          </Show>
                        </div>
                      </th>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <For each={table.getRowModel().rows}>
              {(row) => (
                <tr class="hover:bg-gray-50 transition-colors">
                  <For each={row.getVisibleCells()}>
                    {(cell) => (
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Show when={props.enablePagination !== false}>
        <div class="mt-4 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              class="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              {"<<"}
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              class="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              {"<"}
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              class="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              {">"}
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              class="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              {">>"}
            </button>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-700">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.currentTarget.value));
              }}
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <For each={[10, 20, 30, 40, 50]}>
                {(pageSize) => (
                  <option value={pageSize}>Show {pageSize}</option>
                )}
              </For>
            </select>
          </div>
        </div>
      </Show>
    </div>
  );
}
