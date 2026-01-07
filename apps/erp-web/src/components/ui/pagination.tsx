import { splitProps, type JSX, type ParentComponent } from "solid-js";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-solid";

// Base Pagination wrapper
export interface PaginationProps extends JSX.HTMLAttributes<HTMLElement> {
  class?: string;
}

export const Pagination: ParentComponent<PaginationProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      class={cn("mx-auto flex w-full justify-center", local.class)}
      {...others}
    >
      {local.children}
    </nav>
  );
};

// Pagination content (list container)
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

// Pagination link
export interface PaginationLinkProps extends Omit<
  JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
  "size"
> {
  isActive?: boolean;
  size?: ButtonProps["size"];
  class?: string;
}

export const PaginationLink: ParentComponent<PaginationLinkProps> = (props) => {
  const [local, others] = splitProps(props, [
    "class",
    "isActive",
    "size",
    "children",
  ]);

  return (
    <Button
      as="a"
      variant={local.isActive ? "outline" : "ghost"}
      size={local.size || "sm"}
      class={cn(local.class)}
      aria-current={local.isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={local.isActive}
      {...(others as ButtonProps)}
    >
      {local.children}
    </Button>
  );
};

// Pagination previous button
export type PaginationPreviousProps = PaginationLinkProps;

export const PaginationPrevious: ParentComponent<PaginationPreviousProps> = (
  props,
) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      class={cn("pl-1.5!", local.class)}
      {...others}
    >
      <ChevronLeftIcon data-icon="inline-start" />
      <span class="hidden sm:block">{local.children || "Previous"}</span>
    </PaginationLink>
  );
};

// Pagination next button
export type PaginationNextProps = PaginationLinkProps;

export const PaginationNext: ParentComponent<PaginationNextProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      class={cn("pr-1.5!", local.class)}
      {...others}
    >
      <span class="hidden sm:block">{local.children || "Next"}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  );
};

// Pagination ellipsis
export interface PaginationEllipsisProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  class?: string;
}

export const PaginationEllipsis: ParentComponent<PaginationEllipsisProps> = (
  props,
) => {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      class={cn(
        'size-8 flex items-center justify-center [&_svg:not([class*="size-"])]:size-4',
        local.class,
      )}
      {...others}
    >
      <MoreHorizontalIcon />
      <span class="sr-only">More pages</span>
    </span>
  );
};
