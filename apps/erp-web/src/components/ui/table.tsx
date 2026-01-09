import { splitProps, type JSX, type ParentComponent } from "solid-js";
import { cn } from "@/lib/utils";

export interface TableProps extends JSX.HTMLAttributes<HTMLTableElement> {
  class?: string;
}

export const Table: ParentComponent<TableProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <div
      data-slot="table-container"
      class="relative w-full overflow-x-auto h-full overflow-auto"
    >
      <table
        data-slot="table"
        class={cn("w-full caption-bottom text-sm border-collapse", local.class)}
        {...others}
      >
        {local.children}
      </table>
    </div>
  );
};

export interface TableHeaderProps extends JSX.HTMLAttributes<HTMLTableSectionElement> {
  class?: string;
}

export const TableHeader: ParentComponent<TableHeaderProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <thead
      data-slot="table-header"
      class={cn("[&_tr]:border-b sticky", local.class)}
      {...others}
    >
      {local.children}
    </thead>
  );
};

export interface TableBodyProps extends JSX.HTMLAttributes<HTMLTableSectionElement> {
  class?: string;
}

export const TableBody: ParentComponent<TableBodyProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <tbody
      data-slot="table-body"
      class={cn("[&_tr:last-child]:border-0", local.class)}
      {...others}
    >
      {local.children}
    </tbody>
  );
};

export interface TableFooterProps extends JSX.HTMLAttributes<HTMLTableSectionElement> {
  class?: string;
}

export const TableFooter: ParentComponent<TableFooterProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <tfoot
      data-slot="table-footer"
      class={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </tfoot>
  );
};

export interface TableRowProps extends JSX.HTMLAttributes<HTMLTableRowElement> {
  class?: string;
}

export const TableRow: ParentComponent<TableRowProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <tr
      data-slot="table-row"
      class={cn(
        "data-[state=selected]:bg-muted border-b transition-colors",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </tr>
  );
};

export interface TableHeadProps extends JSX.ThHTMLAttributes<HTMLTableCellElement> {
  class?: string;
}

export const TableHead: ParentComponent<TableHeadProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <th
      data-slot="table-head"
      class={cn(
        "sticky top-0 z-10 text-foreground h-10 px-6 text-left align-middle font-medium whitespace-nowrap bg-muted/30 transition-all hover:after:absolute hover:after:right-0 hover:after:top-0 hover:after:h-full hover:after:w-1 hover:after:bg-gray-7 hover:after:content-['']",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </th>
  );
};

export interface TableCellProps extends JSX.TdHTMLAttributes<HTMLTableCellElement> {
  class?: string;
}

export const TableCell: ParentComponent<TableCellProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <td
      data-slot="table-cell"
      class={cn(
        "p-2 px-6 align-middle whitespace-nowrap border-r border-border last:border-r-0 hover:bg-muted/40 transition-colors [&:has([role=checkbox])]:pr-0",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </td>
  );
};

export interface TableCaptionProps extends JSX.HTMLAttributes<HTMLTableCaptionElement> {
  class?: string;
}

export const TableCaption: ParentComponent<TableCaptionProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <caption
      data-slot="table-caption"
      class={cn("text-muted-foreground mt-4 text-sm", local.class)}
      {...others}
    >
      {local.children}
    </caption>
  );
};
