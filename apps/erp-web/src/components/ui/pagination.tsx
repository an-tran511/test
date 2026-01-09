import { For, splitProps, type JSX, type ParentComponent } from "solid-js";
import { Pagination as ArkPagination } from "@ark-ui/solid/pagination";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-solid";

// Base Pagination wrapper - uses Ark UI Root
export interface PaginationProps extends JSX.HTMLAttributes<HTMLElement> {
  class?: string;
  count?: number;
  pageSize?: number;
  page?: number;
  onPageChange?: (details: { page: number }) => void;
  siblingCount?: number;
}

export const Pagination: ParentComponent<PaginationProps> = (props) => {
  const [local, others] = splitProps(props, [
    "class",
    "children",
    "count",
    "pageSize",
    "page",
    "onPageChange",
    "siblingCount",
  ]);

  return (
    <ArkPagination.Root
      count={local.count ?? 0}
      pageSize={local.pageSize ?? 10}
      page={local.page}
      onPageChange={local.onPageChange}
      siblingCount={local.siblingCount ?? 1}
      class={cn("mx-auto flex w-full justify-center", local.class)}
      {...others}
    >
      {local.children}
    </ArkPagination.Root>
  );
};

// Pagination content (list container) - styled wrapper for Context
export interface PaginationContentProps extends JSX.HTMLAttributes<HTMLUListElement> {
  class?: string;
}

export const PaginationContent: ParentComponent<PaginationContentProps> = (
  props,
) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <ul
      data-slot="pagination-content"
      class={cn("gap-0.5 flex items-center", local.class)}
      {...others}
    >
      {local.children}
    </ul>
  );
};

// Pagination item (list item wrapper)
export type PaginationItemProps = JSX.HTMLAttributes<HTMLLIElement>;

export const PaginationItem: ParentComponent<PaginationItemProps> = (props) => {
  const [local, others] = splitProps(props, ["children"]);

  return (
    <li data-slot="pagination-item" {...others}>
      {local.children}
    </li>
  );
};

// Pagination link - wraps Ark UI Item
export interface PaginationLinkProps {
  isActive?: boolean;
  size?: ButtonProps["size"];
  class?: string;
  type?: "page";
  value: number;
}

export const PaginationLink: ParentComponent<PaginationLinkProps> = (props) => {
  const [local] = splitProps(props, [
    "class",
    "isActive",
    "size",
    "children",
    "type",
    "value",
  ]);

  return (
    <ArkPagination.Item type={local.type ?? "page"} value={local.value}>
      <Button
        as="a"
        variant={local.isActive ? "outline" : "ghost"}
        size={local.size || "sm"}
        class={cn(local.class)}
        aria-current={local.isActive ? "page" : undefined}
        data-slot="pagination-link"
        data-active={local.isActive}
      >
        {local.children}
      </Button>
    </ArkPagination.Item>
  );
};

// Pagination previous button - wraps Ark UI PrevTrigger
export type PaginationPreviousProps = Omit<
  JSX.ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> & {
  size?: ButtonProps["size"];
  class?: string;
};

export const PaginationPrevious: ParentComponent<PaginationPreviousProps> = (
  props,
) => {
  const [local, others] = splitProps(props, ["class", "children", "size"]);

  return (
    <ArkPagination.PrevTrigger {...others}>
      <Button
        variant="ghost"
        size={local.size || "default"}
        class={cn("pl-1.5!", local.class)}
        aria-label="Go to previous page"
      >
        <ChevronLeftIcon data-icon="inline-start" />
        <span class="hidden sm:block">{local.children || "Previous"}</span>
      </Button>
    </ArkPagination.PrevTrigger>
  );
};

// Pagination next button - wraps Ark UI NextTrigger
export type PaginationNextProps = Omit<
  JSX.ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> & {
  size?: ButtonProps["size"];
  class?: string;
};

export const PaginationNext: ParentComponent<PaginationNextProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children", "size"]);

  return (
    <ArkPagination.NextTrigger {...others}>
      <Button
        variant="ghost"
        size={local.size || "default"}
        class={cn("pr-1.5!", local.class)}
        aria-label="Go to next page"
      >
        <span class="hidden sm:block">{local.children || "Next"}</span>
        <ChevronRightIcon data-icon="inline-end" />
      </Button>
    </ArkPagination.NextTrigger>
  );
};

// Pagination ellipsis - wraps Ark UI Ellipsis
export interface PaginationEllipsisProps {
  class?: string;
  index: number;
}

export const PaginationEllipsis: ParentComponent<PaginationEllipsisProps> = (
  props,
) => {
  const [local] = splitProps(props, ["class", "index", "children"]);

  return (
    <ArkPagination.Ellipsis index={local.index}>
      <span
        aria-hidden
        data-slot="pagination-ellipsis"
        class={cn(
          'size-8 flex items-center justify-center [&_svg:not([class*="size-"])]:size-4',
          local.class,
        )}
      >
        <MoreHorizontalIcon />
        <span class="sr-only">More pages</span>
      </span>
    </ArkPagination.Ellipsis>
  );
};

// Helper component for rendering pagination pages using Context
export interface PaginationPagesProps {
  class?: string;
}

export const PaginationPages: ParentComponent<PaginationPagesProps> = (
  props,
) => {
  const [local] = splitProps(props, ["class", "children"]);

  return (
    <ArkPagination.Context>
      {(api) => (
        <For each={api().pages}>
          {(page, index) =>
            page.type === "page" ? (
              <PaginationItem>
                <PaginationLink
                  type={page.type}
                  value={page.value}
                  isActive={api().page === page.value}
                  class={local.class}
                >
                  {page.value}
                </PaginationLink>
              </PaginationItem>
            ) : (
              <PaginationItem>
                <PaginationEllipsis index={index()} />
              </PaginationItem>
            )
          }
        </For>
      )}
    </ArkPagination.Context>
  );
};
