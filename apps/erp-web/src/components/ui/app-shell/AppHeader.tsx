import type { JSX } from "solid-js";

export function AppHeader(props: { children: JSX.Element }) {
  return (
    <header
      class="
        fixed top-0 inset-x-0 z-50
        h-(--header-height)
        flex items-center px-6
      "
    >
      {props.children}
    </header>
  );
}
